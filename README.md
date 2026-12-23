# Landing UI Component Library

Standalone ESM component library designed to be hosted on GitHub and loaded on demand by `dynamic-themes-app` via `GitHubComponentLoader` (jsDelivr / GitHub Raw / local CDN).

## Adding a New Component
1. Create a folder under `src/components/<component-id>/` with `manifest.json` and `index.tsx`.
2. Consume semantic CSS variables (`var(--brand-primary)`, `var(--brand-surface)`, `var(--font-heading)`, `var(--radius-card)`) so any tenant theme applies automatically.
3. Run `npm run build` (or `node scripts/build-library.mjs`) to generate `dist/<component-id>/<version>/index.js` and `dist/registry.json`.
4. Commit and push to GitHub.
