import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('[inline-css] dist/index.html not found.');
  process.exit(1);
}

let templateHtml = fs.readFileSync(indexPath, 'utf8');

// 1. Inline emitted CSS stylesheets directly into <head> to eliminate render-blocking CSS requests
const linkRegex = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi;
let inlinedCount = 0;

templateHtml = templateHtml.replace(linkRegex, (match, href) => {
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
templateHtml = templateHtml.replace(
  /<script\b[^>]*type=["']module["'][^>]*><\/script>\s*/gi,
  (match) => {
    scriptTags.push(match.trim());
    return '';
  }
);

if (scriptTags.length > 0) {
  templateHtml = templateHtml.replace(
    '</body>',
    `    ${scriptTags.join('\n    ')}\n  </body>`
  );
}

// 3. Pre-render every static route into dist/<route>/index.html for 0.000 CLS & 1-hop LCP
const ssrEntry = path.join(ssrDir, 'entry-server.js');
if (fs.existsSync(ssrEntry)) {
  const { renderRoute, PAGE_TITLES } = await import(pathToFileURL(ssrEntry).href);
  const rootStartMarker = '<div id="root">';
  const rootEndMarker = '    <script type="module"';
  const startIdx = templateHtml.indexOf(rootStartMarker);
  const endIdx = templateHtml.indexOf(rootEndMarker);

  if (startIdx === -1 || endIdx === -1) {
    throw new Error('[inline-css] Could not locate #root boundaries in dist/index.html');
  }

  const beforeRoot = templateHtml.slice(0, startIdx);
  const afterRoot = templateHtml.slice(endIdx);

  const routes = Object.keys(PAGE_TITLES);
  for (const route of routes) {
    const { html: renderedHtml, title } = renderRoute(route);
    const escapedTitle = title
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    const headWithTitle = beforeRoot.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapedTitle}</title>`
    );

    const routeDocument = `${headWithTitle}<div id="root" data-prerendered="${route}">${renderedHtml}</div>\n${afterRoot}`;

    const outFile =
      route === '/'
        ? indexPath
        : path.join(distDir, `${route.slice(1)}.html`);

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, routeDocument, 'utf8');
  }

  console.log(
    `[inline-css] Pre-rendered ${routes.length} static routes with inline CSS (${routes.join(', ')}).`
  );
  fs.rmSync(ssrDir, { recursive: true, force: true });
} else {
  fs.writeFileSync(indexPath, templateHtml, 'utf8');
}

console.log(
  `[inline-css] Done: inlined ${inlinedCount} stylesheet(s), positioned ${scriptTags.length} module script(s) at end of <body>.`
);
