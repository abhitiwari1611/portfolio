/**
 * Build-time prerender: injects the server-rendered app into dist/index.html so
 * content paints before any JavaScript runs (faster FCP/LCP, crawlable, works
 * without JS). The client then hydrates the same markup (see src/main.jsx).
 */
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ssrDir = path.join(root, 'dist-ssr');
const htmlPath = path.join(root, 'dist', 'index.html');
const MARKER = '<div id="root"></div>';

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = await readFile(htmlPath, 'utf8');

if (!template.includes(MARKER)) {
  throw new Error(`prerender: ${MARKER} not found in dist/index.html`);
}

const appHtml = render();
await writeFile(htmlPath, template.replace(MARKER, `<div id="root">${appHtml}</div>`));
await rm(ssrDir, { recursive: true, force: true });

console.log(`prerender: wrote ${(appHtml.length / 1024).toFixed(1)} KB of static markup into dist/index.html`);
