import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const DOMAIN = 'https://www.flortekfrpcover.com';
const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SSR_DIR = path.resolve(ROOT_DIR, 'dist-ssr');
const SITEMAP_PATH = path.resolve(ROOT_DIR, 'public', 'sitemap.xml');

async function getRoutesFromSitemap() {
  const xml = await fs.readFile(SITEMAP_PATH, 'utf8');
  const locMatches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
  const routes = locMatches.map((match) => {
    const loc = match[1].trim();
    const pathname = loc.startsWith(DOMAIN) ? loc.slice(DOMAIN.length) : new URL(loc).pathname;
    if (!pathname || pathname === '/') return '/';
    return pathname.replace(/\/+$/, '');
  });
  return [...new Set(routes)];
}

function buildHeadTags(helmet) {
  if (!helmet) return '';
  const parts = [
    helmet.title?.toString() || '',
    helmet.priority?.toString() || '',
    helmet.meta?.toString() || '',
    helmet.link?.toString() || '',
    helmet.script?.toString() || '',
  ]
    .map((s) => s.trim())
    .filter(Boolean);

  return parts.join('\n  ');
}

function injectIntoTemplate(template, appHtml, headTags) {
  // Remove fallback <title> from index.html so Helmet's <title> is the sole <title>
  let result = template.replace(/<title>[\s\S]*?<\/title>\s*/i, '');
  // Use replacer functions so literal `$$` in JSON-LD (e.g. priceRange: "$$") is preserved
  result = result.replace('</head>', () => `  ${headTags}\n</head>`);
  result = result.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);
  return result;
}

function validateHtml(route, html) {
  const canonicalMatches = html.match(/<link[^>]+rel="canonical"[^>]*>/gi) || [];
  const titleMatches = html.match(/<title[^>]*>[\s\S]*?<\/title>/gi) || [];
  const descMatches = html.match(/<meta[^>]+name="description"[^>]*>/gi) || [];
  const ldJsonMatches = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>/gi) || [];
  const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);

  const expectedCanonical = route === '/' ? `${DOMAIN}/` : `${DOMAIN}${route}`;
  const canonicalHref = canonicalMatches[0]?.match(/href="([^"]+)"/i)?.[1];

  const errors = [];
  if (canonicalMatches.length !== 1) errors.push(`expected 1 canonical, got ${canonicalMatches.length}`);
  if (canonicalHref !== expectedCanonical) errors.push(`canonical href="${canonicalHref}" != "${expectedCanonical}"`);
  if (titleMatches.length !== 1) errors.push(`expected 1 title, got ${titleMatches.length}`);
  if (descMatches.length !== 1) errors.push(`expected 1 description, got ${descMatches.length}`);
  if (ldJsonMatches.length !== 1) errors.push(`expected 1 JSON-LD script, got ${ldJsonMatches.length}`);
  if (!h1Match || !h1Match[1].replace(/<[^>]+>/g, '').trim()) errors.push('missing non-empty <h1> in rendered body');
  if (html.includes('<template id="B:0">')) errors.push('unexpected Suspense fallback in prerendered HTML');

  if (errors.length > 0) {
    throw new Error(`Prerender validation failed for ${route}: ${errors.join('; ')}`);
  }
}

async function prerender() {
  const routes = await getRoutesFromSitemap();
  console.log(`Prerendering ${routes.length} routes from sitemap.xml...`);

  await build({
    ssr: {
      noExternal: ['react-helmet-async'],
    },
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: 'dist-ssr',
      emptyOutDir: true,
      rollupOptions: {
        output: {
          format: 'esm',
        },
      },
    },
    logLevel: 'silent',
  });

  try {
    const template = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');
    const serverEntryUrl = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href;
    const { render } = await import(serverEntryUrl);

    for (const route of routes) {
      const { html: appHtml, helmet } = render(route);
      const headTags = buildHeadTags(helmet);
      const finalHtml = injectIntoTemplate(template, appHtml, headTags);

      validateHtml(route, finalHtml);

      const outPath =
        route === '/'
          ? path.join(DIST_DIR, 'index.html')
          : path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');

      await fs.mkdir(path.dirname(outPath), { recursive: true });
      await fs.writeFile(outPath, finalHtml, 'utf8');
      console.log(`  ✓ ${route} -> ${path.relative(ROOT_DIR, outPath)}`);
    }

    console.log(`Successfully prerendered ${routes.length} routes.`);
  } finally {
    await fs.rm(SSR_DIR, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
