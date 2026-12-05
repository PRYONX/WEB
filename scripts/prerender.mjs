import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const ssrEntry = join(root, 'dist-ssr', 'entry-server.js');

const { render } = await import(pathToFileURL(ssrEntry).href);

const template = readFileSync(join(distDir, 'index.html'), 'utf8');

const routes = [
  '/',
  '/services',
  '/products',
  '/solutions',
  '/how-we-work',
  '/about',
  '/team',
  '/contact',
  '/pricing',
  '/security',
  '/terms',
  '/privacy-policy',
  '/products/ai-call-agent',
  '/products/youdoc',
  '/products/zero-cloud',
  '/products/meeting-analyzer',
];

for (const route of routes) {
  const html = render(route);
  const out = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const dir = route === '/' ? distDir : join(distDir, route.slice(1));
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), out);
  console.log(`prerendered ${route}`);
}

rmSync(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('prerender complete');
