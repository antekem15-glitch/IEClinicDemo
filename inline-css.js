import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const distDir = path.resolve('dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('[inline-css] dist/index.html not found.');
  process.exit(1);
}

let html = fs.readFileSync(indexPath, 'utf8');

// 1. Inline emitted CSS stylesheets directly into <head> to eliminate render-blocking CSS requests
const linkRegex = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi;
let inlinedCount = 0;

html = html.replace(linkRegex, (match, href) => {
  const cleanHref = href.replace(/^\//, '');
  const cssPath = path.join(distDir, cleanHref);
  if (!fs.existsSync(cssPath)) {
    return match;
  }
  const cssContent = fs.readFileSync(cssPath, 'utf8');
  const gzipBytes = zlib.gzipSync(cssContent).length;
  console.log(
    `[inline-css] Inlining ${href} (${(cssContent.length / 1024).toFixed(2)} KiB raw, ${(gzipBytes / 1024).toFixed(2)} KiB gzip)`
  );
  inlinedCount += 1;
  return `<style>${cssContent}</style>`;
});

// 2. Ensure <script type="module"> sits at the end of <body>, not in <head>
const scriptTags = [];
html = html.replace(/<script\b[^>]*type=["']module["'][^>]*><\/script>\s*/gi, (match) => {
  scriptTags.push(match.trim());
  return '';
});

if (scriptTags.length > 0) {
  html = html.replace('</body>', `    ${scriptTags.join('\n    ')}\n  </body>`);
}

fs.writeFileSync(indexPath, html, 'utf8');
console.log(
  `[inline-css] Done: inlined ${inlinedCount} stylesheet(s), positioned ${scriptTags.length} module script(s) at end of <body>.`
);
