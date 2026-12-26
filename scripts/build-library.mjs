import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

async function loadEsbuild() {
  try {
    return (await import('esbuild')).default;
  } catch {
    const pnpmDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../node_modules/.pnpm');
    if (fs.existsSync(pnpmDir)) {
      const entry = fs.readdirSync(pnpmDir).find((d) => d.startsWith('esbuild@'));
      if (entry) {
        const mainPath = path.join(pnpmDir, entry, 'node_modules', 'esbuild', 'lib', 'main.js');
        return (await import(pathToFileURL(mainPath).href)).default;
      }
    }
    throw new Error('esbuild not found. Run npm install inside ui-component-library.');
  }
}

const esbuild = await loadEsbuild();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const componentsDir = path.join(rootDir, 'src', 'components');
const distDir = path.join(rootDir, 'dist');

fs.mkdirSync(distDir, { recursive: true });

const componentFolders = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

const registry = [];

for (const folder of componentFolders) {
  const compDir = path.join(componentsDir, folder);
  const manifestPath = path.join(compDir, 'manifest.json');
  const entryPath = path.join(compDir, 'index.tsx');

  if (!fs.existsSync(manifestPath) || !fs.existsSync(entryPath)) {
    console.warn(`Skipping ${folder}: missing manifest.json or index.tsx`);
    continue;
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const outDir = path.join(distDir, manifest.id, manifest.version);
  fs.mkdirSync(outDir, { recursive: true });

  await esbuild.build({
    stdin: {
      contents: `
        import RawComponent from './index.tsx';
        import { withStyleProps } from '../../shared/withStyleProps';
        export default withStyleProps(RawComponent);
      `,
      resolveDir: compDir,
      loader: 'tsx',
    },
    bundle: true,
    format: 'esm',
    jsx: 'automatic',
    minify: true,
    sourcemap: true,
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    outfile: path.join(outDir, 'index.js'),
  });

  const entryRelative = `${manifest.id}/${manifest.version}/index.js`;
  const compiledManifest = {
    ...manifest,
    entry: entryRelative,
  };

  fs.writeFileSync(
    path.join(outDir, 'manifest.json'),
    JSON.stringify(compiledManifest, null, 2),
  );

  registry.push(compiledManifest);
  console.log(`Built ${manifest.id}@${manifest.version} -> dist/${entryRelative}`);
}

fs.writeFileSync(
  path.join(distDir, 'registry.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), components: registry }, null, 2),
);
console.log(`Generated dist/registry.json with ${registry.length} components.`);
