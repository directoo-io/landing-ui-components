import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const libDir = path.join(rootDir, 'lib');

fs.rmSync(libDir, { recursive: true, force: true });
fs.mkdirSync(libDir, { recursive: true });

const entryPoints = [
  'index.ts',
  'entries/effects.ts',
  'entries/sections.ts',
  'entries/themes/antera.ts',
  'entries/themes/saffron-ember.ts',
  'entries/themes/kalingapatnam.ts',
  'entries/themes/le-tosoro.ts',
  'entries/themes/seadock.ts',
  'entries/themes/maryadaramanna.ts',
  'entries/themes/refined-one.ts',
].map((rel) => path.join(srcDir, rel));

const sharedOptions = {
  entryPoints,
  bundle: true,
  sourcemap: true,
  jsx: 'automatic',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  outbase: srcDir,
  outdir: libDir,
};

// 1. ESM build (.js) with code splitting
await esbuild.build({
  ...sharedOptions,
  format: 'esm',
  splitting: true,
  chunkNames: 'chunks/[name]-[hash]',
});

// 2. CJS build (.cjs)
await esbuild.build({
  ...sharedOptions,
  format: 'cjs',
  outExtension: { '.js': '.cjs' },
});

// 3. Copy root-styles.css
fs.copyFileSync(path.join(srcDir, 'root-styles.css'), path.join(libDir, 'root-styles.css'));

// 4. Generate TypeScript declarations (.d.ts)
execSync('npx tsc -p tsconfig.lib.json', { cwd: rootDir, stdio: 'inherit' });

console.log('Built npm library into lib/');
