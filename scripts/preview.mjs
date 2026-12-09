import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize, resolve } from 'node:path';

/**
 * Dependency-free preview server for the prerendered build.
 *
 * `vite preview` treats the project as a SPA and serves dist/index.html for
 * every route, so a direct load of /products/youdoc renders the homepage
 * markup first and React then hydrates it into the product page (a real
 * hydration mismatch). Production (Vercel) gives the filesystem precedence
 * and serves dist/products/youdoc/index.html. This server mirrors that
 * behaviour locally.
 */

const args = process.argv.slice(2);
const portArg = args.indexOf('--port');
const port = Number(
  (portArg >= 0 ? args[portArg + 1] : undefined) ?? process.env.PORT ?? 4173,
);
const root = resolve(process.env.PREVIEW_ROOT ?? 'dist');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

async function findFile(pathname) {
  const clean = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, '');
  const candidates = [];
  if (clean.endsWith('/')) {
    candidates.push(join(root, clean, 'index.html'));
  } else {
    candidates.push(join(root, clean));
    candidates.push(join(root, clean, 'index.html'));
    candidates.push(join(root, `${clean}.html`));
  }
  for (const candidate of candidates) {
    try {
      const info = await stat(candidate);
      if (info.isFile()) return candidate;
    } catch {
      // try the next candidate
    }
  }
  return null;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const file = await findFile(url.pathname);

  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      '<!doctype html><title>404</title><h1>404 — Not found</h1>' +
        '<p>This route was not prerendered.</p><a href="/">Go home</a>',
    );
    return;
  }

  const body = await readFile(file);
  res.writeHead(200, {
    'Content-Type': types[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  res.end(body);
});

server.listen(port, () => {
  console.log(`Previewing ${root} at http://localhost:${port}`);
});
