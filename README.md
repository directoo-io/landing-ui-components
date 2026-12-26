# @directoo/landing-ui-components

Reusable React UI component library for landing page websites, with both an **npm/GitHub library build (`lib/`)** and a **CDN ESM build (`dist/`)** for `dynamic-themes-app`.

---

## 1. Installation (Build-Time — Recommended for Fastest Page Loads)

```bash
npm install @directoo/landing-ui-components
```

Or install directly from GitHub:

```bash
npm install git+https://github.com/directoo-io/landing-ui-components.git#main
```

### Quick Start

Import default root styles once in your app entry (optional if using `<ThemeProvider>`), then import components from the root package or tree-shakeable subpath exports:

```tsx
import '@directoo/landing-ui-components/root-styles.css';
import {
  ThemeProvider,
  AnteraHeader,
  AnteraHero,
  AcetAuroraHero,
  CtaBanner,
} from '@directoo/landing-ui-components';

export function LandingPage() {
  return (
    <ThemeProvider theme="antera" rootStyles={{ primary: '#1c4b27' }}>
      <AnteraHeader brandName="My Restaurant" />
      <AnteraHero headline="Crafted Fresh Daily" />
      <AcetAuroraHero headline="Evenings under the stars" />
      <CtaBanner title="Book a Table" buttonLabel="Reserve" buttonUrl="#book" />
    </ThemeProvider>
  );
}
```

### Subpath Imports

- `@directoo/landing-ui-components/themes/antera`
- `@directoo/landing-ui-components/themes/saffron-ember`
- `@directoo/landing-ui-components/themes/kalingapatnam`
- `@directoo/landing-ui-components/themes/le-tosoro`
- `@directoo/landing-ui-components/themes/seadock`
- `@directoo/landing-ui-components/themes/maryadaramanna`
- `@directoo/landing-ui-components/themes/refined-one`
- `@directoo/landing-ui-components/effects`
- `@directoo/landing-ui-components/sections`
- `@directoo/landing-ui-components/root-styles.css`

---

## 2. Runtime CDN ESM Usage (Dynamic Loading via `dist/`)

Each component is also built as an independent ES module (`dist/<component-id>/<version>/index.js`) with `dist/registry.json` for on-demand loading via `@platform/component-sdk`'s `GitHubComponentLoader`.

1. Map `react`, `react-dom`, and `react/jsx-runtime` in your HTML `<script type="importmap">` to `window.__PLATFORM_REACT__`, `window.__PLATFORM_REACT_DOM__`, and `window.__PLATFORM_JSX_RUNTIME__`.
2. Point `GitHubComponentLoader` at `https://cdn.jsdelivr.net/gh/directoo-io/landing-ui-components@v1.3.0/dist` (or dynamically `import()` any `dist/<component-id>/<version>/index.js`).

---

## Builds & Publishing

- **NPM Library Build (`lib/`):** `npm run build:lib` — builds ESM, CJS, TypeScript `.d.ts` declarations, and `tokens.css` into `lib/`.
- **CDN Component Build (`dist/`):** `npm run build` — generates `dist/<component-id>/<version>/index.js` and `dist/registry.json`.
- **Build Everything:** `npm run build:all` — runs both `build:lib` and `build`.
- **Publish Publicly to npm:** `npm publish --access public`

---

## Adding a New Component

1. Create a folder under `src/components/<component-id>/` with `manifest.json` and `index.tsx`.
2. Consume semantic CSS variables (`var(--brand-primary)`, `var(--brand-surface)`, `var(--font-heading)`, `var(--radius-card)`) so any tenant theme applies automatically.
3. Re-export it from `src/entries/` (or `src/index.ts`) for the npm library build.
4. Run `npm run build:all`, commit (`src/`, `lib/`, and `dist/`), and push.
