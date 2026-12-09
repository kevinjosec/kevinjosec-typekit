# Changelog

## 0.2.0 (unreleased)

### Fixed
- Works on React 18: `react/jsx-runtime` is no longer bundled (0.1.x shipped React 19's JSX runtime and crashed on React 18).
- CommonJS entry is now `dist/index.cjs` and loads with `require()`; separate type files for ESM (`.d.ts`) and CJS (`.d.cts`).
- `@tailwindcss/vite` removed from runtime dependencies. Installing the kit now adds 2 small packages (`clsx`, `tailwind-merge`) instead of ~38 including Vite and native binaries.
- All `npm audit` advisories resolved (0 vulnerabilities).
- `style.css` no longer contains Tailwind's Preflight reset or unused theme variables (2.6 kB, layered).
- `className` reliably overrides defaults (`tailwind-merge`).
- `Label` accepts `htmlFor` and all native label props.
- All components forward refs and native props (`id`, `aria-*`, `data-*`, handlers).
- Tarball contains only `dist/`, README, LICENSE: no duplicate unbundled build, `vite.svg`, or broken source maps; `dist/` is cleaned on each build.
- README matches the real exports (`LeadText`, not `Lead`).

### Added
- `as` prop on `Heading`, `Title`, `Subheading`, `Subtitle` to choose `h1`–`h6`.
- `@kevinjosec/typekit/tailwind.css` for Tailwind v4 apps.
- `cn` helper export.
- MIT license, `sideEffects`, `engines`, `keywords`.
- Tests, lint, package checks, and a pack-and-install verification on React 18/19.

### Changed
- Peer range is now `react ^18 || ^19` (was the open-ended `>=18`). `react-dom` is no longer a peer: the kit never imports it.
- Build uses tsdown instead of Vite library mode; Vite is only for the demo app.
