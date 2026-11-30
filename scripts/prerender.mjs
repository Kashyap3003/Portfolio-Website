// Build step: render the React app to static HTML and inject it into
// dist/index.html. The browser then hydrates that markup (see src/main.jsx).
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const serverDir = resolve(root, 'dist-server');
const htmlPath = resolve(root, 'dist/index.html');

const { render } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href);
const appHtml = render();

const template = readFileSync(htmlPath, 'utf8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('prerender: <!--app-html--> placeholder not found in dist/index.html');
}
writeFileSync(htmlPath, template.replace('<!--app-html-->', appHtml));
rmSync(serverDir, { recursive: true, force: true });

console.log(`prerender: wrote ${(appHtml.length / 1024).toFixed(1)} KB of HTML into dist/index.html`);
