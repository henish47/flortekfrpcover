import fs from 'node:fs';
import path from 'node:path';

const DOMAIN = 'https://www.flortekfrpcover.com';
const DIST_DIR = path.resolve('dist');
const SITEMAP_PATH = path.resolve('public/sitemap.xml');

const JS_BUDGET_KB = 1200;
const CSS_BUDGET_KB = 100;

function walk(dir) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else out.push(full);
  }
  return out;
}

function getRoutesFromSitemap() {
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  return [...new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => {
    const loc = m[1].trim();
    const p = loc.startsWith(DOMAIN) ? loc.slice(DOMAIN.length) : new URL(loc).pathname;
    return !p || p === '/' ? '/' : p.replace(/\/+$/, '');
  }))];
}

const errors = [];
const warnings = [];

const routes = getRoutesFromSitemap();
const titles = new Map();
const descs = new Map();
const routeSet = new Set(routes);
let jsonLdCount = 0;

for (const route of routes) {
  const filePath = route === '/'
    ? path.join(DIST_DIR, 'index.html')
    : path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');

  if (!fs.existsSync(filePath)) {
    errors.push(`Missing prerendered HTML for ${route}`);
    continue;
  }

  const html = fs.readFileSync(filePath, 'utf8');
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta[^>]+name="description"[^>]*content="([^"]*)"/i);
  const canonicalMatch = html.match(/<link[^>]+rel="canonical"[^>]*href="([^"]+)"/i);
  const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const ldMatches = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];

  const expectedCanonical = route === '/' ? `${DOMAIN}/` : `${DOMAIN}${route}`;
  if (!canonicalMatch || canonicalMatch[1] !== expectedCanonical) {
    errors.push(`${route}: invalid canonical "${canonicalMatch?.[1]}"`);
  }
  if (!h1Match || !h1Match[1].replace(/<[^>]+>/g, '').trim()) {
    errors.push(`${route}: missing H1`);
  }
  if (ldMatches.length !== 1) {
    errors.push(`${route}: expected 1 JSON-LD block, got ${ldMatches.length}`);
  } else {
    jsonLdCount++;
    try {
      const raw = ldMatches[0][1];
      JSON.parse(raw);
      if (/ProductGroup|AggregateOffer/i.test(raw)) {
        errors.push(`${route}: forbidden schema type (ProductGroup/AggregateOffer) found`);
      }
      if (/Savaliya/i.test(raw)) {
        errors.push(`${route}: unverified owner name found in JSON-LD`);
      }
      if (/aggregateRating/i.test(raw)) {
        errors.push(`${route}: unverified aggregateRating found in JSON-LD`);
      }
    } catch (e) {
      errors.push(`${route}: invalid JSON-LD (${e.message})`);
    }
  }

  if (titleMatch) {
    const t = titleMatch[1].trim();
    if (titles.has(t)) errors.push(`Duplicate title on ${route} and ${titles.get(t)}`);
    titles.set(t, route);
  } else {
    errors.push(`${route}: missing <title>`);
  }

  if (descMatch) {
    const d = descMatch[1].trim();
    if (descs.has(d)) errors.push(`Duplicate description on ${route} and ${descs.get(d)}`);
    descs.set(d, route);
  } else {
    errors.push(`${route}: missing meta description`);
  }

  // Check img tags have alt attribute
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  for (const img of imgs) {
    if (!/\balt=/i.test(img)) {
      errors.push(`${route}: <img> missing alt attribute: ${img.slice(0, 80)}`);
    }
  }

  // Check internal links
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/gi)].map((m) => m[1]);
  for (const href of hrefs) {
    if (
      href.startsWith('/assets/') ||
      href.startsWith('/images/') ||
      href.startsWith('/pdfs/') ||
      /\.(pdf|xml|txt|png|jpg|jpeg|webp|svg|ico|css|js)$/i.test(href)
    ) {
      continue;
    }
    const norm = href === '/' ? '/' : href.replace(/\/+$/, '');
    if (!routeSet.has(norm)) {
      warnings.push(`${route}: internal link to non-sitemap route "${href}"`);
    }
  }
}

// FAQ count check
const faqHtml = fs.readFileSync(path.join(DIST_DIR, 'faq/index.html'), 'utf8');
const faqDetailsCount = (faqHtml.match(/<details\b/gi) || []).length;
if (faqDetailsCount < 34) {
  errors.push(`Expected >= 34 FAQ <details> blocks in dist/faq/index.html, found ${faqDetailsCount}`);
}

// Bundle budgets
const assets = walk(path.join(DIST_DIR, 'assets'));
const jsKB = assets.filter((f) => f.endsWith('.js')).reduce((s, f) => s + fs.statSync(f).size, 0) / 1024;
const cssKB = assets.filter((f) => f.endsWith('.css')).reduce((s, f) => s + fs.statSync(f).size, 0) / 1024;
if (jsKB > JS_BUDGET_KB) errors.push(`JS bundle budget exceeded: ${jsKB.toFixed(1)} KB > ${JS_BUDGET_KB} KB`);
if (cssKB > CSS_BUDGET_KB) errors.push(`CSS bundle budget exceeded: ${cssKB.toFixed(1)} KB > ${CSS_BUDGET_KB} KB`);

// Report
console.log(JSON.stringify({
  routesChecked: routes.length,
  validJsonLdBlocks: jsonLdCount,
  faqDetailsCount,
  jsTotalKB: Number(jsKB.toFixed(2)),
  cssTotalKB: Number(cssKB.toFixed(2)),
  jsBudgetKB: JS_BUDGET_KB,
  cssBudgetKB: CSS_BUDGET_KB,
  warningsCount: warnings.length,
  errorsCount: errors.length,
}, null, 2));

if (warnings.length) {
  console.warn('Warnings:\n' + [...new Set(warnings)].slice(0, 15).map((w) => '  - ' + w).join('\n'));
}
if (errors.length) {
  console.error('Errors:\n' + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log('Quality gate PASSED.');
