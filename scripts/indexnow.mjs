import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const ENDPOINT = 'https://api.indexnow.org/indexnow';
const DEFAULT_HOST = 'www.flortekfrpcover.com';
const DEFAULT_KEY = 'e7b65e24492247849435ad7ad1903849';
const MAX_BATCH_SIZE = 10000; // Official IndexNow protocol limit per POST request
const MAX_RETRIES = 2;

const RESPONSE_HELP = {
  200: 'OK — URLs received and processed successfully.',
  202: 'Accepted — URLs received; key validation is pending.',
  400: 'Bad Request — Invalid request format or payload.',
  403: 'Forbidden — Key not valid (key file missing, wrong content, or unreachable).',
  422: 'Unprocessable Entity — URLs do not belong to host or key does not match schema.',
  429: 'Too Many Requests — Potential spam/rate limit hit; retry later with backoff.',
};

function parseArgs(argv) {
  const args = {
    submit: false,
    dryRun: true,
    all: false,
    confirmProduction: false,
    since: null,
    urls: null,
    stateFile: null,
    writeState: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--submit') {
      args.submit = true;
      args.dryRun = false;
    } else if (token === '--dry-run') {
      args.dryRun = true;
      args.submit = false;
    } else if (token === '--all') {
      args.all = true;
    } else if (token === '--confirm-production') {
      args.confirmProduction = true;
    } else if (token === '--write-state') {
      args.writeState = true;
    } else if (token === '--since' && argv[i + 1]) {
      args.since = argv[++i];
    } else if (token.startsWith('--since=')) {
      args.since = token.slice('--since='.length);
    } else if (token === '--urls' && argv[i + 1]) {
      args.urls = argv[++i];
    } else if (token.startsWith('--urls=')) {
      args.urls = token.slice('--urls='.length);
    } else if (token === '--state' && argv[i + 1]) {
      args.stateFile = argv[++i];
    } else if (token.startsWith('--state=')) {
      args.stateFile = token.slice('--state='.length);
    }
  }
  return args;
}

function validateHostAndKey(host, key) {
  if (!/^[a-zA-Z0-9.-]+$/.test(host)) {
    throw new Error(`Invalid IndexNow host: "${host}"`);
  }
  const lower = host.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower.endsWith('.local') ||
    lower.endsWith('.vercel.app') ||
    lower !== DEFAULT_HOST
  ) {
    throw new Error(
      `Refusing non-canonical host "${host}". Only "${DEFAULT_HOST}" is permitted for FLORTEK IndexNow submissions.`
    );
  }
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    throw new Error(`Invalid IndexNow key format (must be 8-128 chars, [a-zA-Z0-9-]).`);
  }
}

function normalizeUrl(rawUrl, expectedHost) {
  const parsed = new URL(rawUrl.trim());
  if (parsed.protocol !== 'https:') {
    throw new Error(`URL must use https:// protocol: ${rawUrl}`);
  }
  if (parsed.hostname.toLowerCase() !== expectedHost.toLowerCase()) {
    throw new Error(`URL host "${parsed.hostname}" does not match canonical host "${expectedHost}": ${rawUrl}`);
  }
  parsed.hash = '';
  const pathname = parsed.pathname === '/' ? '/' : parsed.pathname.replace(/\/+$/, '');
  return `${parsed.origin}${pathname}${parsed.search}`;
}

function parseSitemapEntries(xml, expectedHost) {
  const entries = new Map();
  const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/gi)];
  for (const block of blocks) {
    const locMatch = block[1].match(/<loc>\s*([^<]+?)\s*<\/loc>/i);
    if (!locMatch) continue;
    const url = normalizeUrl(locMatch[1], expectedHost);
    const lastmodMatch = block[1].match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/i);
    entries.set(url, lastmodMatch ? lastmodMatch[1].trim() : '');
  }
  return entries;
}

function sha256(content) {
  return crypto.createHash('sha256').update(content).digest('hex');
}

function readLocalKeyFile(filePath, expectedKey, required) {
  if (!fs.existsSync(filePath)) {
    if (required) throw new Error(`Missing IndexNow key file: ${filePath}`);
    return false;
  }
  const content = fs.readFileSync(filePath, 'utf8');
  if (content.charCodeAt(0) === 0xfeff) {
    throw new Error(`IndexNow key file must not contain a UTF-8 BOM: ${filePath}`);
  }
  if (content !== expectedKey) {
    throw new Error(
      `IndexNow key file content mismatch in ${filePath} (expected exact 32-char key without extra whitespace).`
    );
  }
  return true;
}

function computeDistHashes(sitemapUrls, host) {
  const hashes = new Map();
  const distDir = path.resolve('dist');
  for (const url of sitemapUrls) {
    const p = new URL(url).pathname;
    const filePath = p === '/' ? path.join(distDir, 'index.html') : path.join(distDir, p.slice(1), 'index.html');
    if (fs.existsSync(filePath)) {
      const html = fs.readFileSync(filePath, 'utf8');
      // Strip volatile hashed asset filenames so pure code-split renames don't trigger false submissions
      const stableContent = html
        .replace(/\/assets\/[A-Za-z0-9_.-]+\.(js|css)/g, '/assets/[HASH].$1')
        .replace(/\s+/g, ' ')
        .trim();
      hashes.set(normalizeUrl(url, host), sha256(stableContent));
    }
  }
  return hashes;
}

function readGitFile(ref, relPath) {
  try {
    return execFileSync('git', ['show', `${ref}:${relPath}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return null;
  }
}

function gitChangedFiles(sinceRef) {
  try {
    const out = execFileSync('git', ['diff', '--name-only', `${sinceRef}..HEAD`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return out.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  } catch {
    return [];
  }
}

function detectChangedUrls({ args, currentEntries, host, statePath }) {
  const added = [];
  const updated = [];
  const deleted = [];
  let source = 'none';

  if (args.all) {
    source = 'all-sitemap';
    return {
      source,
      added: [...currentEntries.keys()],
      updated: [],
      deleted: [],
      selected: [...currentEntries.keys()],
    };
  }

  if (args.urls) {
    source = 'explicit-urls';
    const rawList = args.urls.split(',').map((u) => u.trim()).filter(Boolean);
    const dedup = [...new Set(rawList.map((u) => normalizeUrl(u, host)))];
    for (const url of dedup) {
      if (currentEntries.has(url)) updated.push(url);
      else deleted.push(url);
    }
    return { source, added, updated, deleted, selected: dedup };
  }

  if (statePath && fs.existsSync(statePath)) {
    source = `state:${statePath}`;
    const prev = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    const prevUrls = prev.urls || {};
    const distHashes = computeDistHashes([...currentEntries.keys()], host);

    for (const [url, lastmod] of currentEntries.entries()) {
      const sig = distHashes.get(url) || `lastmod:${lastmod}`;
      if (!(url in prevUrls)) {
        added.push(url);
      } else if (prevUrls[url] !== sig) {
        updated.push(url);
      }
    }
    for (const oldUrl of Object.keys(prevUrls)) {
      if (!currentEntries.has(oldUrl)) {
        deleted.push(normalizeUrl(oldUrl, host));
      }
    }
    const selected = [...new Set([...added, ...updated, ...deleted])];
    return { source, added, updated, deleted, selected };
  }

  if (args.since) {
    source = `git:${args.since}`;
    const prevXml = readGitFile(args.since, 'public/sitemap.xml');
    if (prevXml) {
      const prevEntries = parseSitemapEntries(prevXml, host);
      for (const [url, lastmod] of currentEntries.entries()) {
        if (!prevEntries.has(url)) added.push(url);
        else if (lastmod && prevEntries.get(url) !== lastmod) updated.push(url);
      }
      for (const oldUrl of prevEntries.keys()) {
        if (!currentEntries.has(oldUrl)) deleted.push(oldUrl);
      }
    } else {
      // No previous sitemap at ref (e.g. initial sanitized commit) -> treat current sitemap as added
      added.push(...currentEntries.keys());
    }

    // Also include global SEO/metadata changes when they touch core homepage/shared meta
    const changedFiles = gitChangedFiles(args.since);
    if (changedFiles.includes('src/utils/seoData.js') || changedFiles.includes('src/components/common/SEO.jsx')) {
      for (const url of currentEntries.keys()) {
        if (!added.includes(url) && !updated.includes(url)) updated.push(url);
      }
    } else {
      if (changedFiles.includes('index.html') || changedFiles.includes('src/pages/Home.jsx')) {
        const home = `https://${host}/`;
        if (currentEntries.has(home) && !added.includes(home) && !updated.includes(home)) {
          updated.push(home);
        }
      }
    }

    const selected = [...new Set([...added, ...updated, ...deleted])];
    return { source, added, updated, deleted, selected };
  }

  return { source: 'no-diff-ref', added, updated, deleted, selected: [] };
}

function writeStateFile(statePath, currentEntries, host) {
  const distHashes = computeDistHashes([...currentEntries.keys()], host);
  const urls = {};
  for (const [url, lastmod] of currentEntries.entries()) {
    urls[url] = distHashes.get(url) || `lastmod:${lastmod}`;
  }
  fs.mkdirSync(path.dirname(statePath), { recursive: true });
  fs.writeFileSync(
    statePath,
    JSON.stringify({ host, updatedAt: new Date().toISOString(), urls }, null, 2) + '\n',
    'utf8'
  );
}

async function verifyRemoteKeyFile(keyLocation, expectedKey) {
  const res = await fetch(keyLocation, {
    method: 'GET',
    headers: { 'User-Agent': 'FLORTEK-IndexNow-Client/1.0' },
  });
  if (!res.ok) {
    throw new Error(`Remote key verification failed: GET ${keyLocation} returned HTTP ${res.status}.`);
  }
  const body = (await res.text()).trim();
  if (body !== expectedKey) {
    throw new Error(`Remote key verification failed: content at ${keyLocation} does not match configured key.`);
  }
  console.log(`Remote key verified: ${keyLocation} (HTTP ${res.status})`);
}

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function postBatch(payload, batchIndex, totalBatches) {
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    const help = RESPONSE_HELP[res.status] || 'Unexpected HTTP status.';
    console.log(
      `[Batch ${batchIndex + 1}/${totalBatches}] HTTP ${res.status} (${payload.urlList.length} URLs): ${help}`
    );

    if (res.status === 200 || res.status === 202) {
      return { status: res.status, count: payload.urlList.length };
    }

    if (res.status === 429 && attempt < MAX_RETRIES) {
      const retryAfterHeader = res.headers.get('retry-after');
      const waitSeconds = retryAfterHeader ? Math.min(Math.max(Number(retryAfterHeader) || 10, 5), 60) : 10 * (attempt + 1);
      console.warn(`Rate limited (429). Waiting ${waitSeconds}s before retry ${attempt + 1}/${MAX_RETRIES}...`);
      await sleep(waitSeconds * 1000);
      continue;
    }

    const bodyText = await res.text().catch(() => '');
    throw new Error(
      `IndexNow submission failed on batch ${batchIndex + 1}/${totalBatches} with HTTP ${res.status}: ${bodyText || help}`
    );
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const host = (process.env.INDEXNOW_HOST || DEFAULT_HOST).trim();
  const key = (process.env.INDEXNOW_KEY || DEFAULT_KEY).trim();
  const keyLocation = `https://${host}/${key}.txt`;

  validateHostAndKey(host, key);

  // Validate local key files
  const publicKeyPath = path.resolve('public', `${key}.txt`);
  const distKeyPath = path.resolve('dist', `${key}.txt`);
  readLocalKeyFile(publicKeyPath, key, true);
  const distKeyPresent = readLocalKeyFile(distKeyPath, key, false);

  // Parse & validate sitemap.xml
  const sitemapPath = path.resolve('public', 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    throw new Error(`Missing sitemap: ${sitemapPath}`);
  }
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const currentEntries = parseSitemapEntries(sitemapXml, host);
  if (currentEntries.size === 0) {
    throw new Error('Sitemap contains zero valid canonical URLs.');
  }

  // Enforce production-only guard when submitting
  if (args.submit) {
    const vercelEnv = (process.env.VERCEL_ENV || '').toLowerCase();
    if (vercelEnv === 'preview' || vercelEnv === 'development') {
      throw new Error(`Refusing IndexNow submission in non-production VERCEL_ENV="${vercelEnv}".`);
    }
    const explicitlyAllowed =
      process.env.ALLOW_INDEXNOW_SUBMIT === 'true' ||
      vercelEnv === 'production' ||
      args.confirmProduction;
    if (!explicitlyAllowed) {
      throw new Error(
        'Refusing live IndexNow submission: set ALLOW_INDEXNOW_SUBMIT=true, VERCEL_ENV=production, or pass --confirm-production.'
      );
    }
  }

  const statePath = args.stateFile ? path.resolve(args.stateFile) : null;
  const diff = detectChangedUrls({ args, currentEntries, host, statePath });
  const uniqueUrls = [...new Set(diff.selected)];

  // Ensure every non-deleted URL matches sitemap canonical list when not using explicit URLs
  for (const url of uniqueUrls) {
    normalizeUrl(url, host);
  }

  const report = {
    mode: args.submit ? 'SUBMIT' : 'DRY_RUN',
    endpoint: ENDPOINT,
    host,
    keyLocation,
    localPublicKeyValid: true,
    localDistKeyValid: distKeyPresent,
    sitemapUrlCount: currentEntries.size,
    diffSource: diff.source,
    addedCount: diff.added.length,
    updatedCount: diff.updated.length,
    deletedCount: diff.deleted.length,
    totalSelected: uniqueUrls.length,
    urlList: uniqueUrls,
  };

  if (args.dryRun) {
    console.log(JSON.stringify(report, null, 2));
    console.log('DRY RUN complete — no network requests sent to IndexNow.');
    if (args.writeState && statePath) {
      writeStateFile(statePath, currentEntries, host);
      console.log(`State manifest written to ${statePath}`);
    }
    return;
  }

  if (uniqueUrls.length === 0) {
    console.log('No added, updated, or deleted URLs detected — skipping IndexNow submission.');
    return;
  }

  // Verify live key file before submitting
  await verifyRemoteKeyFile(keyLocation, key);

  // Split into IndexNow-compliant chunks (max 10,000 URLs)
  const batches = [];
  for (let i = 0; i < uniqueUrls.length; i += MAX_BATCH_SIZE) {
    batches.push(uniqueUrls.slice(i, i + MAX_BATCH_SIZE));
  }

  const results = [];
  for (let i = 0; i < batches.length; i++) {
    const payload = {
      host,
      key,
      keyLocation,
      urlList: batches[i],
    };
    const res = await postBatch(payload, i, batches.length);
    results.push(res);
  }

  if (args.writeState && statePath) {
    writeStateFile(statePath, currentEntries, host);
    console.log(`Updated state manifest written to ${statePath}`);
  }

  console.log(JSON.stringify({ submitted: true, batches: results, totalUrls: uniqueUrls.length }, null, 2));
}

main().catch((err) => {
  console.error(`IndexNow Error: ${err.message}`);
  process.exit(1);
});
