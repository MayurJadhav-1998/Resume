import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const { render, jsonLd } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

const built = new Date().toISOString().slice(0, 10);
const siteUrl = 'https://mayurjadhav-1998.github.io/Resume/';
let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!html.includes('<div id="root"></div>')) throw new Error('root placeholder not found');
html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
html = html.replace('<!--jsonld-->', `<script type="application/ld+json">${jsonLd(built)}</script>`);
// inline the (small) stylesheet and preload the fonts used above the fold
const cssLink = html.match(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/);
if (cssLink) {
  const css = fs.readFileSync(path.join(dist, cssLink[1].replace(/^\/Resume\//, '')), 'utf8');
  html = html.replace(cssLink[0], `<style>${css}</style>`);
}
const assets = fs.readdirSync(path.join(dist, 'assets'));
const preload = ['bricolage-grotesque-latin-opsz-normal', 'fraunces-latin-opsz-normal']
  .map((n) => assets.find((f) => f.startsWith(n + '-') && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/Resume/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ');
html = html.replace('</head>', `    ${preload}\n  </head>`);
fs.writeFileSync(path.join(dist, 'index.html'), html);

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}</loc><lastmod>${built}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
);
console.log('prerendered index.html and wrote sitemap.xml');
