# @kevinjosec/typekit

Typography primitives for React (18 and 19), styled with Tailwind CSS classes.

- React 18 and 19, ESM and CommonJS, TypeScript types for both
- Every component forwards its `ref` and accepts all native HTML props (`id`, `aria-*`, `data-*`, event handlers, …)
- Heading level (`as`) is independent of visual size, so you can keep a correct document outline
- `className` overrides win over the defaults (conflicts are resolved with `tailwind-merge`)
- Two ways to get the styles: through your own Tailwind v4 build, or a small standalone stylesheet with **no global reset**

## Install

```bash
npm install @kevinjosec/typekit
```

Peer dependency: `react` 18 or 19. Runtime dependencies: `clsx`, `tailwind-merge`.

## Styles: pick one

**A. Your app uses Tailwind CSS v4** (recommended). Add one line to your main CSS file, after Tailwind:

```css
@import "tailwindcss";
@import "@kevinjosec/typekit/tailwind.css";
```

Your Tailwind build then generates the kit's classes with your theme (colors, fonts, sizes). Don't also import `style.css`.

**B. Your app does not use Tailwind.** Import the prebuilt stylesheet once, e.g. in your entry file:

```ts
import "@kevinjosec/typekit/style.css";
```

It contains only the classes the components use (about 2.6 kB), no Preflight/reset, and it sits in CSS cascade layers, so your own CSS always overrides it.

## Usage

```tsx
import { Heading, Paragraph, Label } from "@kevinjosec/typekit";

export function Example() {
  return (
    <section>
      <Heading as="h2" size="3xl">Welcome</Heading>
      <Paragraph className="text-lg">Overrides like this one now always win.</Paragraph>
      <Label htmlFor="email">Email</Label>
      <input id="email" />
    </section>
  );
}
```

## Components

| Component | Element | Props besides native ones |
| --- | --- | --- |
| `Heading` | `h1` (change with `as`) | `as`: `h1`–`h6`; `size`: `4xl` · `3xl` · `2xl` (default) · `xl` |
| `Title` | `h1` (change with `as`) | `as` |
| `Subheading` | `h2` (change with `as`) | `as`; `size`: `xl` · `lg` (default) · `md` |
| `Subtitle` | `h3` (change with `as`) | `as` |
| `Paragraph` | `p` | `size`: `sm` · `md` (default) · `lg` |
| `LeadText` | `p` | |
| `Label` | `label` | `size`: `sm` · `md` (default); use `htmlFor` to link it to an input |
| `Caption` | `span` | |
| `Overline` | `span` | |
| `ButtonText` | `span` | Text for *inside* a button; it is not a button itself |

`cn(...classes)` is also exported: `clsx` + `tailwind-merge`, handy for your own components.

Accessibility note: the defaults keep 0.1.x behaviour (`Heading` and `Title` are both `h1`). Use one `h1` per page and set `as` on the rest.

## Development

```bash
npm install
npm run dev           # demo app
npm test              # unit tests (jsdom)
npm run build         # dist/: ESM, CJS, types, style.css, tailwind.css
npm run verify:pack   # installs the packed tarball on React 18 and 19, ESM, CJS, TS and Tailwind
```

`npm publish` runs typecheck, lint, tests, build, package checks (publint, are-the-types-wrong) and `verify:pack` first.

## License

MIT
