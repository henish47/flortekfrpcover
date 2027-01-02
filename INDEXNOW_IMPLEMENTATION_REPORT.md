# FLORTEK — Automatic IndexNow Implementation Report

**Website:** `https://www.flortekfrpcover.com/`
**Branch:** `flortek-preview-sanitized`
**Protocol Endpoint:** `https://api.indexnow.org/indexnow`
**Official Documentation:** `https://www.indexnow.org/documentation`
**Live Submission Status:** **NOT SENT** (held cleanly until production deployment approval)

---

## 1. API Key Hosting & Routing

| Item | Value |
| --- | --- |
| API Key | `e7b65e24492247849435ad7ad1903849` |
| Source File | `public/e7b65e24492247849435ad7ad1903849.txt` (`32` bytes, UTF-8, no BOM, no trailing newline) |
| Built Artifact | `dist/e7b65e24492247849435ad7ad1903849.txt` (`32` bytes, exact match verified) |
| Expected Live URL | `https://www.flortekfrpcover.com/e7b65e24492247849435ad7ad1903849.txt` |
| Vercel Rewrite Guard | Added `e7b65e24492247849435ad7ad1903849\.txt$` exclusion in `vercel.json` so Vercel serves the text file instead of `/index.html` |
| Response Headers | `Content-Type: text/plain; charset=utf-8`, `Cache-Control: public, max-age=3600, must-revalidate` |

---

## 2. Automation Architecture

### `scripts/indexnow.mjs` (Zero Extra Dependencies)
- **Canonical validation:** Accepts only `https://www.flortekfrpcover.com` URLs; rejects `localhost`, `*.vercel.app`, `flortekindustries.com`, HTTP URLs, and malformed keys.
- **Local key verification:** Verifies `public/{key}.txt` (required) and `dist/{key}.txt` (if built) contain the exact 32-character key without BOM or extra whitespace.
- **Remote key verification (submit mode):** Performs `GET https://www.flortekfrpcover.com/e7b65e24492247849435ad7ad1903849.txt` and verifies `HTTP 200` + exact body match before sending any POST submission.
- **Change detection modes:**
  - `--all` — Selects all `32` canonical URLs from `public/sitemap.xml` (for the initial major release).
  - `--since <git-ref>` — Diffs `public/sitemap.xml` against `<git-ref>` to detect added, `<lastmod>`-updated, and deleted URLs; also marks URLs updated when `src/utils/seoData.js` or `src/components/common/SEO.jsx` changes, or `/` when `index.html` / `src/pages/Home.jsx` changes.
  - `--state <path>` (optional `--write-state`) — Compares stable SHA-256 content hashes of prerendered `dist/**/index.html` (ignoring volatile Vite chunk hashes) to prevent duplicate submissions when nothing meaningful changed.
  - `--urls <csv>` — Explicit comma-separated canonical URLs (deduplicated, flags non-sitemap URLs as deletions).
- **Bulk batching & deduplication:** Deduplicates all URLs and chunks POST requests to the official `10,000` URLs/request IndexNow limit.
- **Production-only safety guards:** Refuses submission if `VERCEL_ENV` is `preview` or `development`, or if none of `ALLOW_INDEXNOW_SUBMIT=true`, `VERCEL_ENV=production`, or `--confirm-production` is set.
- **Rate-limit handling:** On `HTTP 429`, retries up to `2` times respecting `Retry-After` (bounded between `5 s` and `60 s`).

### NPM Scripts Added (`package.json`)
- `npm run indexnow:dry-run` — Default safe dry-run (`0` URLs without diff ref, no network requests).
- `npm run indexnow:dry-run:all` — Dry-run preview of all `32` canonical URLs.
- `npm run indexnow:submit` — Guarded submission entry point (requires production confirmation + remote key verification).

### GitHub Actions Workflow (`.github/workflows/indexnow.yml`)
- **Manual (`workflow_dispatch`):** Restricted to `refs/heads/main`, defaults to `mode: dry-run`; live submit requires explicit `confirm_production: true`.
- **Automatic (`deployment_status`):** Strictly dormant until **all three** conditions are true:
  1. `deployment_status.state == 'success'`
  2. `deployment.environment == 'Production'`
  3. Repository variable `INDEXNOW_AUTO_ENABLED == 'true'` (set by owner only after approving production rollout).
- Never fires on pull requests, feature branches, or Vercel Preview deployments.

---

## 3. Official IndexNow Response Codes Handled

| HTTP Code | Meaning | Script Behavior |
| :---: | --- | --- |
| `200` | OK — URLs received and processed | Log success & continue |
| `202` | Accepted — Key validation pending | Log success & continue |
| `400` | Bad Request — Invalid format | Throw & exit `1` |
| `403` | Forbidden — Key invalid or unreachable | Throw & exit `1` |
| `422` | Unprocessable Entity — Host/key mismatch | Throw & exit `1` |
| `429` | Too Many Requests — Rate limited | Bounded retry with `Retry-After` backoff (max 2 retries), then fail |

---

## 4. Verification Results (Local Preview Branch)

- `npm run build`: **PASSED** (`32/32` routes prerendered in `8.77s`).
- `npm run quality-gate`: **PASSED** (`32` valid JSON-LD blocks, `34` FAQ `<details>`, JS `942.21 KB`, CSS `65.24 KB`, `0` warnings, `0` errors).
- Key file check: `PUB_BYTES=32`, `DST_BYTES=32`, exact content `e7b65e24492247849435ad7ad1903849`.
- `node scripts/indexnow.mjs --dry-run --all`: **PASSED** (`32` canonical URLs selected, `0` network calls).
- `node scripts/indexnow.mjs --dry-run --since 4543585`: **PASSED** (`32` updated URLs detected from `src/utils/seoData.js`).
- `node scripts/indexnow.mjs --dry-run --urls "https://www.flortekfrpcover.com/,https://www.flortekfrpcover.com/,https://www.flortekfrpcover.com/deleted-test"`: **PASSED** (`2` deduplicated URLs: `1` updated, `1` deleted).
- `node scripts/indexnow.mjs --dry-run` (no diff): **PASSED** (`0` URLs selected).
- Safety guard tests:
  - `--submit --all` without confirmation: **Blocked** (`exit 1`).
  - `INDEXNOW_HOST=flortekfrpcover-preview.vercel.app`: **Blocked** (`exit 1`).
  - `VERCEL_ENV=preview`: **Blocked** (`exit 1`).

---

## 5. Production Activation Checklist (After Owner Approval)

1. Promote approved release to `main` and complete Vercel production deployment.
2. Confirm key file returns `HTTP 200` and exact body `e7b65e24492247849435ad7ad1903849` at `https://www.flortekfrpcover.com/e7b65e24492247849435ad7ad1903849.txt` (with `text/plain` content-type).
3. Run the **initial 32-URL submission** once (either via GitHub Actions `workflow_dispatch` on `main` with `mode=all` + `confirm_production=true`, or locally with `ALLOW_INDEXNOW_SUBMIT=true node scripts/indexnow.mjs --submit --all --confirm-production`).
4. Verify `HTTP 200` or `202` in logs and check **Bing Webmaster Tools → IndexNow** for received URLs.
5. Enable ongoing automatic incremental submissions by setting GitHub repository variable `INDEXNOW_AUTO_ENABLED=true`.
6. **Preserved:** All 7 optimization phases, Lighthouse fixes, 88 products, 34 FAQ answers, 32 routes, `sitemap.xml`, `robots.txt`, `llms.txt`, Bing & GSC verification tags, CSP/security rules, and confidential price list removal.
