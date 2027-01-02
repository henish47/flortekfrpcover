# FLORTEK — Final Release Verification Report

**Branch Verified:** `flortek-preview-sanitized` (base commit `4330ed2` + final factual/certification fixes committed directly on top)
**Production Baseline:** `main` @ `5c9f207` (**NOT merged, NOT deployed**)
**Latest Known Preview URL:** `https://flortekfrpcover-hjlls5vzd-henish.vercel.app/` (protected by Vercel Authentication/SSO — external unauthenticated curl redirected to `vercel.com/login`)
**Production Readiness Verdict:** **`CONDITIONAL READY`** — technically clean, sanitized, built, and verified (`32/32` routes, `88` designs, `34` FAQs, **Desktop LH 97/100/96/100**, **Mobile LH 69/100/96/100**). Final production promotion requires explicit owner approval plus acknowledgement of the open items in Sections 6 & 7 below.

---

## 1. Deployment & Git Ancestry Check

- **Verified branch:** `flortek-preview-sanitized` (clean orphan sanitized branch — **no** legacy price-list PDF commits in reachable history).
- **Preview commits prior to this report commit:**
  - `ef86b2a` — Initial sanitized preview snapshot (no price-list PDF history, no anti-debug JS)
  - `4543585` — Hero WebP LCP image (`-76%`), 6 hero thumbnails (`-99.7%`), logo dimensions
  - `1543faa` — 32-route Bing metadata, gallery/hero/logo WebP, tiny favicon, deferred `gtag.js`, hero LCP `opacity:0` removal, WCAG fixes
  - `7c39094` — Production-gated automatic IndexNow integration & key file
  - `4330ed2` — Upgraded `/frp-cover-manufacturer-india` landing page & competitor analysis
- **Vercel Preview URL check:** `https://flortekfrpcover-hjlls5vzd-henish.vercel.app/` returned SSO login redirect (`https://vercel.com/login?next=...`), confirming Vercel Preview Deployment Protection is active. `vercel` CLI is not installed locally, so live deployment SHA/URL confirmation for the newest commit must be checked inside the Vercel dashboard.

---

## 2. Actual Measured Lighthouse 13.9.1 Results (vs Baseline `ef86b2a`)

Executed locally in headless Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) via `lighthouse 13.9.1` against the freshly built `dist/` bundle served on `http://127.0.0.1:4173/`. **No scores fabricated.**

| Metric | Baseline (`ef86b2a`, Preview, Mobile, LH 13.6.0) | **Measured Mobile** (`dist/`, Local, LH 13.9.1) | **Measured Desktop** (`dist/`, Local, LH 13.9.1) |
| --- | :---: | :---: | :---: |
| **Performance** | `69` | **`69`** *(single-run local; see note)* | **`97`** |
| **Accessibility** | `89` | **`100`** (**+11**) | **`100`** |
| **Best Practices** | `92` | **`96`** (**+4**) | **`96`** |
| **SEO** | `69` *(preview `noindex`)* | **`100`** *(indexable build)* | **`100`** |
| **FCP** | `1.2 s` (`1153.8 ms`) | **`0.9 s`** (**-25%**) | **`0.3 s`** |
| **LCP** | `4.2 s` (`4175.7 ms`) | **`3.4 s`** (**-0.8 s**) | **`0.7 s`** |
| **TBT** | `645 ms` | **`970 ms`** | **`120 ms`** |
| **CLS** | `0` | **`0`** | **`0.066`** |
| **Speed Index** | `2.9 s` (`2921.8 ms`) | **`2.4 s`** (**-0.5 s**) | **`1.0 s`** |
| **Time to Interactive** | `5.1 s` (`5095.5 ms`) | **`4.9 s`** | **`0.9 s`** |
| **Total Transfer Weight** | `2,675 KiB` (`2,738,800 B`) | **`578 KiB`** (**-78.4%**) | **`578 KiB`** (**-78.4%**) |
| **Main-Thread Work** | `3.3 s` | **`2.7 s`** (**-0.6 s**) | **`0.8 s`** |
| **Est. Image Savings** | `2,088 KiB` | **`39 KiB`** (**-98.1%**) | **`44 KiB`** |

### Key Lighthouse Audit Status
- `color-contrast`: **PASS (`1.0`, 0 failures)** — fixed from `9` nodes.
- `heading-order`: **PASS (`1.0`)** — fixed from `3` nodes.
- `target-size`: **PASS (`1.0`)** — fixed from `2` nodes.
- `unsized-images`: **PASS (`1.0`)** — fixed from `15` nodes.
- **2 console 404s (local-only artifact):** `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js` return 404 strictly under local `vite preview`; Vercel serves them on deployed environments. Zero app JS errors, zero `ERR_CONNECTION_RESET`.
- **Informational non-scoring item:** `label-content-name-mismatch` flagged the 6 hero thumbnail buttons (`aria-label="Preview ..."` vs visible `40T`/`25T` text). Accessibility still scored **`100/100`** on both Mobile and Desktop.
- **Mobile Performance (`69`) explanation:** Total transfer dropped 78.4% (`2,675 → 578 KiB`), FCP improved to `0.9 s`, and Speed Index to `2.4 s`. Single-run mobile score remained `69` solely because **TBT was `970 ms`** (`vendor-react` hydration `534 ms` / `370 ms` scripting, `gtag.js` `314 ms` / `278 ms` scripting with `76 KiB` unused, full SSR doc parse `1,106 ms`). Per owner instruction, no additional optimization campaign was started; analytics were NOT disabled to inflate scores.

---

## 3. Core Integrity Checks

- **Product count (`src/pages/Products.jsx`):** **`88` unique product `id` entries** verified. Interactive search, category filter, shape filter, load filter, and `openModal` quote trigger all present.
- **Centralized FAQs (`src/data/aeoFaqs.js` + `dist/faq/index.html`):** **`34` FAQ entries** verified (and `34` `<details>` blocks prerendered).
- **Canonical routes (`public/sitemap.xml` + `dist/`):** **`32` routes** prerendered with `32/32` valid JSON-LD blocks, unique titles (`41–58` chars), unique descriptions (`144–158` chars), valid canonicals, and non-empty `<h1>`.
- **Smart Product Selector (`src/pages/SizeChartPage.jsx`):** Verified present with 4-page PDF link (`/pdfs/flortek-complete-size-chart.pdf`). Note: quote action lives via modal/navigation rather than inline `openModal` inside `SizeChartPage.jsx` — confirm during live smoke test.
- **WhatsApp & Mobile Sticky Bar (`src/components/common/FloatingAction.jsx`):** Verified `Call | WhatsApp | Get Quote`, accessible dark green `#0E7A3D`, `aria-label="Get Quote"`.
- **Enquiry Form (`src/components/common/InquiryModal.jsx`):** Verified `botcheck` honeypot, `Escape` key handler, `Delivery` location field, Web3Forms integration, and privacy-safe `trackEvent`.
- **Final `npm run build` & `npm run quality-gate`:** **PASSED** (`32/32` routes, `32/32` valid JSON-LD, `34` FAQ `<details>`, JS `951.96 KB / 1,200 KB` budget, CSS `65.83 KB / 100 KB` budget, **`0` warnings, `0` errors**).

---

## 4. Fixes Applied During Final Verification

1. **Distinction between `88 Designs` and `88 Sizes` (Item #6):**
   - Fixed misleading title `"88 Sizes"` → **`"88 Designs"`** in `src/utils/seoData.js` and `src/pages/seo/FRPCoverManufacturerIndia.jsx` (`FRP Manhole Cover Manufacturer India: 88 Designs | FLORTEK`, `58` chars, unique).
   - Accurate distinction: FLORTEK catalogs **`88` product designs**; `src/data/dimensions.js` contains `31` light/medium sizes, `15` heavy-duty chart rows, `7` recessed sizes, `20` gulley sizes, and `3` moulded grating thicknesses (`+ 31` close-rib dims).
2. **Removed remaining unsupported certification claims (Item #7):**
   - Cleaned `ISO 9001:2015` and `BS EN 124 certified` statements across **7 files**: `About.jsx`, `Top10Manufacturers.jsx`, `FRPCoverExporter.jsx`, `FRPvsCastIronCovers.jsx`, `HeavyDutyFeatures.jsx`, `FRPManholeCovers.jsx`, and `MunicipalFRPCovers.jsx` (also cleaned raw `**Municipal FRP Covers**` markdown in `MunicipalFRPCovers.jsx`).
   - Verified `dist/frp-cover-manufacturer-india/index.html`: `2` spec tables, `4` visible `<details>` FAQs matching `FAQPage` JSON-LD, `0` raw markdown asterisks, `0` old legal names, `0` unverified ISO claims.
3. **Remaining Low-Priority Legal Name Standardization (Documented, Not Mass-Refactored):**
   - `27` secondary blog/SEO source files still contain `FLORTEK INDUSTRIES PVT. LTD.` in body copy/fallback props (note `seoData.js` + `SEO.jsx` already override all `<title>`, `<meta>`, `og:*`, `twitter:*`, and `Organization` JSON-LD globally with `FLORTEK` / `FLORK INDUTRIES PRIVATE LIMITED`). Recommended as a minor post-launch copy cleanup once the exact incorporation spelling is confirmed.

---

## 5. IndexNow & Confidential PDF Verification

- **IndexNow key file:** `public/e7b65e24492247849435ad7ad1903849.txt` and `dist/e7b65e24492247849435ad7ad1903849.txt` verified (`32` bytes, exact key, excluded from SPA rewrite in `vercel.json`, served as `text/plain; charset=utf-8`).
- **Workflow safety:** `.github/workflows/indexnow.yml` defaults to `dry-run` and remains **dormant** until owner sets `INDEXNOW_AUTO_ENABLED=true` on production. Zero live submissions sent.
- **Public PDFs in `public/` & `dist/`:** **ONLY** `brochure.pdf` and `pdfs/flortek-complete-size-chart.pdf`.
- **Confidential price list PDF (`FLORTEK PL WEF 01.05.2026 - BASIC PRICE LIST.pdf`):** **ABSENT** from working tree, `public/`, `dist/`, and all reachable commits of `flortek-preview-sanitized`.

---

## 6. Historical Exposure & Unresolved Owner Discrepancies

### Historical Confidential PDF Exposure (Legacy Branches Only)
- Legacy commit **`916264a`** (reachable from local non-preview branches such as `main` / `flortek-production-release`, **NOT** from `flortek-preview-sanitized`) contains `public/FLORTEK PL WEF 01.05.2026 - BASIC PRICE LIST.pdf` (`428,956` bytes).
- **Never push `flortek-production-release` or any branch carrying `916264a`.** Treat the old pricing sheet as historically exposed on GitHub if `origin/main` ever contained it, and rotate pricing if required.

### Unresolved Legal & Business Confirmations (Owner Required)
1. **Exact legal spelling:** Confirm **`FLORK INDUTRIES PRIVATE LIMITED`** vs incorporation certificate (`FLORK` vs `FLORTEK`, `INDUTRIES` vs `INDUSTRIES`).
2. **GST / CIN mismatch:** Previous GST `24AAHFF1407D1Z3` (4th char `F` = Firm) conflicts with `Private Limited` status. `gstNo` remains `null` / unpublished until verified.
3. **Operating days & weekly holiday:** Only daily timings (`09:00 AM – 06:00 PM IST`) are confirmed.
4. **Privacy Policy & Terms of Service:** Copy still pending owner approval (non-link placeholders in footer).
5. **Secondary domain (`flortekindustries.com`):** Confirmed owned; no DNS/redirect changes made pending separate approval.
6. **Web3Forms dashboard:** Owner must verify domain allowlist & recipient email inside Web3Forms dashboard.

---

## 7. Safe Production Integration & Rollback Procedure

> **CRITICAL:** `flortek-preview-sanitized` is a clean **orphan** branch with **unrelated Git history** from `main` (`5c9f207`). **Do NOT run `git merge flortek-preview-sanitized` into `main` directly** (that would fail with unrelated histories or re-introduce legacy PDF history via a merge parent!).

### Approved Production Release Steps (Only After Owner Sign-Off)
1. **Backup tag on current production:** `git tag prod-backup-pre-release main` (and note current production deployment ID in Vercel for instant 1-click rollback).
2. **Clean production switch (recommended, preserves sanitized history):**
   - Create a fresh snapshot commit on top of `main` **OR** replace `main` only after backing up — safest zero-rewrite method: copy the verified tree from `flortek-preview-sanitized` onto a new commit on `main` (e.g., `git checkout main && git rm -rf . && git checkout flortek-preview-sanitized -- . && git commit -m "release: promote verified FLORTEK optimization suite"`), review `git diff --stat`, and push `main` **only after owner confirms**. *(Note: keeping the old commit in `main`'s past retains historical `916264a` unless GitHub history is rewritten separately with owner approval.)*
3. **Post-deploy verification (live production):**
   - Confirm `https://www.flortekfrpcover.com/` returns `HTTP 200`, `49`-char title, `151`-char description, `msvalidate.01`, `google-site-verification`, and **no** `X-Robots-Tag: noindex`.
   - Confirm `https://www.flortekfrpcover.com/e7b65e24492247849435ad7ad1903849.txt` returns `HTTP 200` (`text/plain`) with exact 32-char key.
   - Confirm `https://www.flortekfrpcover.com/FLORTEK%20PL%20WEF%2001.05.2026%20-%20BASIC%20PRICE%20LIST.pdf` does **not** return a PDF.
   - Test one real enquiry submission (with owner approval) + WhatsApp + phone links.
   - Run **IndexNow initial 32-URL submission once** (`workflow_dispatch` on `main` with `mode=all`, `confirm_production=true`), then enable `INDEXNOW_AUTO_ENABLED=true`.
   - Request recrawl of `/` and `/frp-cover-manufacturer-india` in Google Search Console & Bing Webmaster Tools.

### Instant Rollback Plan
1. **Vercel Instant Rollback (< 30s):** Vercel Dashboard → Deployments → select previous `5c9f207` production deployment → **Promote to Production**.
2. **Git Rollback:** `git revert` the release commit on `main` (or reset to `prod-backup-pre-release` with approval) and disable `INDEXNOW_AUTO_ENABLED`.

---

## Final Gate
**STOPPED at the final production approval gate.** No merge to `main`, no production deployment, and no live IndexNow submissions have been performed.
