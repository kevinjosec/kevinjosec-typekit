import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  platform: "neutral",
  target: "es2020",
  tsconfig: "tsconfig.lib.json",
  dts: true,
  clean: true,
  sourcemap: false,
  // Never bundle React (including react/jsx-runtime) or runtime deps:
  // the consumer's copy must be used, or React 18 apps break.
  deps: { neverBundle: [/^react(\/.*)?$/, /^react-dom(\/.*)?$/, "clsx", "tailwind-merge"] },
  outExtensions: ({ format }) => ({ js: format === "cjs" ? ".cjs" : ".js", dts: format === "cjs" ? ".d.cts" : ".d.ts" }),
});
