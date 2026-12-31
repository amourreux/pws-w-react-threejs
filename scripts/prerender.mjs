import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const indexUrl = new URL('../dist/index.html', import.meta.url);
const template = await readFile(indexUrl, 'utf8');
const root = '<div id="root"></div>';

if (!template.includes(root)) {
  throw new Error('Could not find the app root in the built HTML.');
}

// Keep the temporary server bundle outside dist and within reach of node_modules.
const tempRoot = new URL('../node_modules/.vite-temp/', import.meta.url);
await mkdir(tempRoot, { recursive: true });
const outDir = await mkdtemp(new URL('prerender-', tempRoot));

try {
  await build({
    ssr: { noExternal: ['react-vertical-timeline-component'] },
    build: {
      ssr: 'src/entry-server.jsx',
      outDir,
      copyPublicDir: false,
    },
  });
  const { render } = await import(pathToFileURL(join(outDir, 'entry-server.js')));
  await writeFile(indexUrl, template.replace(root, () => `<div id="root">${render()}</div>`));
} finally {
  await rm(outDir, { recursive: true, force: true });
}
