# Landing UI Component Library

Standalone GitHub-hosted ESM UI component library for multi-tenant landing pages. Each component is bundled as an independent ES module (`dist/<component-id>/<version>/index.js`) with a JSON schema manifest (`manifest.json`) and indexed in `dist/registry.json` so host applications (such as `dynamic-themes-app`) can load components on demand at runtime without rebuilding.

---

## How to Use

### 1. Share the Host React Singleton (Required)

Every component in `dist/` is built with `react`, `react-dom`, and `react/jsx-runtime` marked as **external**. Your host app must expose its React singletons and map them with an HTML `<script type="importmap">`:

In `index.html`:

```html
<script type="importmap">
  {
    "imports": {
      "react": "data:text/javascript,const R=window.__PLATFORM_REACT__;export default R;export const {useState,useEffect,useMemo,useCallback,useRef,useContext,createContext,Fragment,Suspense,lazy,forwardRef,memo,createElement,cloneElement,Children}=R;",
      "react-dom": "data:text/javascript,const D=window.__PLATFORM_REACT_DOM__;export default D;export const {createPortal,flushSync}=D;",
      "react/jsx-runtime": "data:text/javascript,const J=window.__PLATFORM_JSX_RUNTIME__;export const {jsx,jsxs,Fragment}=J;"
    }
  }
</script>
```

In your app entry (`src/main.tsx`):

```ts
import React from 'react';
import * as ReactDOM from 'react-dom';
import * as jsxRuntime from 'react/jsx-runtime';

const globalAny = window as unknown as Record<string, unknown>;
globalAny.__PLATFORM_REACT__ = React;
globalAny.__PLATFORM_REACT_DOM__ = ReactDOM;
globalAny.__PLATFORM_JSX_RUNTIME__ = jsxRuntime;
```

---

### 2. Load Components with `GitHubComponentLoader` (`@platform/component-sdk`)

```ts
import { GitHubComponentLoader } from '@platform/component-sdk';

const loader = new GitHubComponentLoader({
  repoBaseUrl: 'https://cdn.jsdelivr.net/gh/directoo-io/landing-ui-components@v1.3.0/dist',
});

// List all available components and their propsSchema/defaultProps
const catalog = await loader.listCatalog();

// Load a specific component by ID and version
const { Component, manifest } = await loader.loadComponent('antera-hero', '1.0.0');
```

Render it in React:

```tsx
<Component {...manifest.defaultProps} />
```

---

### 3. Direct CDN / ESM Usage (Without `@platform/component-sdk`)

You can also fetch the catalog and dynamically `import()` any component directly from jsDelivr:

```ts
const BASE_URL = 'https://cdn.jsdelivr.net/gh/directoo-io/landing-ui-components@v1.3.0/dist';

// 1. Fetch component catalog
const registry = await fetch(`${BASE_URL}/registry.json`).then((r) => r.json());

// 2. Dynamically import a component bundle
const mod = await import(`${BASE_URL}/cta-banner/1.0.0/index.js`);
const CtaBanner = mod.default;
```

> **Note:** Versioned tags (e.g. `@v1.3.0`) are recommended in production so jsDelivr serves immutable cached bundles.

---

## Theming & CSS Variables

Components consume semantic CSS custom properties so any tenant theme applies automatically:

- `--brand-primary`
- `--brand-surface`
- `--font-heading`
- `--radius-card`

Define these variables on your root or section wrapper (for example via `@platform/theme-engine`'s `ThemeRoot` / `SectionLayoutWrapper`) to style all loaded components consistently.

---

## Repository Structure

```text
├── src/
│   ├── components/
│   │   └── <component-id>/
│   │       ├── manifest.json   # Component ID, version, category, propsSchema, defaultProps
│   │       └── index.tsx       # React component (default export)
│   └── shared/                 # Shared utilities/helpers
├── scripts/
│   └── build-library.mjs       # esbuild bundler + registry.json generator
└── dist/
    ├── registry.json           # Generated catalog of all built components
    └── <component-id>/<version>/
        ├── index.js            # Minified ESM bundle (+ index.js.map)
        └── manifest.json       # Compiled manifest with resolved entry path
```

---

## Adding & Building a New Component

1. Create a folder under `src/components/<component-id>/` with `manifest.json` and `index.tsx` (with a `default` React component export).
2. Use semantic CSS variables (`var(--brand-primary)`, `var(--brand-surface)`, `var(--font-heading)`, `var(--radius-card)`) rather than hardcoded theme colors.
3. Install dependencies and build:
   ```bash
   npm install
   npm run build
   ```
   This runs `node scripts/build-library.mjs`, generating `dist/<component-id>/<version>/index.js` and updating `dist/registry.json`.
4. Commit the updated `src/` and `dist/` files, push to `main`, and create a new version tag (e.g., `v1.3.1`) for CDN consumption.
