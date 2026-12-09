#!/usr/bin/env bash
# Packs the library and installs the tarball into throwaway apps on React 18 and 19,
# then renders every component through both the ESM (import) and CJS (require) entries.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
cd "$ROOT"
TARBALL="$ROOT/$(npm pack --silent --pack-destination "$WORK" | tail -1)"
TARBALL="$WORK/$(basename "$TARBALL")"
echo "Packed: $(basename "$TARBALL")"
tar -tzf "$TARBALL" | sed 's/^/  /'

cat > "$WORK/check.mjs" <<'JS'
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const esm = await import("@kevinjosec/typekit");
const cjs = require("@kevinjosec/typekit");
const names = ["Heading","Title","Subheading","Subtitle","Paragraph","LeadText","Label","Caption","Overline","ButtonText"];
for (const [kind, mod] of [["esm", esm], ["cjs", cjs]]) {
  for (const n of names) {
    const html = renderToStaticMarkup(h(mod[n], { className: "x", "data-k": n }, n));
    if (!html.includes(`data-k="${n}"`) || !html.includes(`>${n}<`)) throw new Error(`${kind} ${n} rendered ${html}`);
  }
  const lbl = renderToStaticMarkup(h(mod.Label, { htmlFor: "e" }, "E"));
  if (!lbl.includes('for="e"')) throw new Error(`${kind} Label htmlFor lost: ${lbl}`);
  const hd = renderToStaticMarkup(h(mod.Heading, { as: "h3" }, "H"));
  if (!hd.startsWith("<h3")) throw new Error(`${kind} Heading as lost: ${hd}`);
}
console.log(`  React ${require("react/package.json").version}: ESM + CJS render OK`);
JS

for V in 18 19; do
  APP="$WORK/app-react$V"
  mkdir -p "$APP" && cp "$WORK/check.mjs" "$APP/"
  (cd "$APP" && npm init -y >/dev/null && npm i --silent --no-audit --no-fund "react@$V" "react-dom@$V" "$TARBALL" >/dev/null)
  COUNT=$(cd "$APP" && npm ls --all --parseable 2>/dev/null | tail -n +2 | wc -l)
  echo "React $V app: $COUNT packages installed in total"
  (cd "$APP" && node check.mjs)
  (cd "$APP" && NODE_ENV=production node check.mjs)
done

# Tailwind v4 consumer: the tailwind.css entry must make the app's build generate the kit's classes.
TW="$WORK/app-tailwind"
mkdir -p "$TW/src"
(cd "$TW" && npm init -y >/dev/null && npm i --silent --no-audit --no-fund react react-dom tailwindcss @tailwindcss/cli "$TARBALL" >/dev/null)
printf '@import "tailwindcss";\n@import "@kevinjosec/typekit/tailwind.css";\n' > "$TW/src/app.css"
echo '<div class="p-4"></div>' > "$TW/src/index.html"
(cd "$TW" && npx tailwindcss -i src/app.css -o out.css >/dev/null 2>&1)
for cls in text-5xl tracking-widest text-gray-500 uppercase; do
  grep -q "\.$cls" "$TW/out.css" || { echo "Tailwind consumer missing .$cls"; exit 1; }
done
echo "Tailwind v4 app: kit classes generated via @kevinjosec/typekit/tailwind.css"

# Standalone stylesheet must not contain Tailwind's Preflight reset.
if grep -q "box-sizing:border-box;margin:0" "$ROOT/dist/style.css"; then echo "style.css contains Preflight"; exit 1; fi
echo "style.css: no global reset"

# TypeScript consumers on React 18 and 19 types, ESM and CJS resolution.
for V in 18 19; do
  TS="$WORK/ts-react$V"
  mkdir -p "$TS"
  (cd "$TS" && npm init -y >/dev/null && npm i --silent --no-audit --no-fund "react@$V" "@types/react@$V" typescript@~6.0.3 "$TARBALL" >/dev/null)
  cat > "$TS/a.tsx" <<'TSX'
import { useRef } from "react";
import { Heading, Label, Paragraph } from "@kevinjosec/typekit";
export function A() {
  const r = useRef<HTMLHeadingElement>(null);
  return <><Heading ref={r} as="h2" size="xl" id="x">t</Heading><Label htmlFor="i">l</Label><Paragraph aria-live="polite">p</Paragraph></>;
}
TSX
  for M in nodenext bundler; do
    MOD=$([ $M = bundler ] && echo esnext || echo nodenext)
    (cd "$TS" && npx tsc --noEmit --strict --jsx react-jsx --module $MOD --moduleResolution $M --skipLibCheck false a.tsx) || { echo "types fail React $V $M"; exit 1; }
  done
  echo "TypeScript (React $V types): nodenext + bundler resolution OK"
done
echo "verify-pack: all checks passed"
