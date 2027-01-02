# FLORTEK — Final Independent GEO Quality & Security Verification Report (Phase 1)

**Audit Date:** 2026-12-30  
**Branch:** `geo-phase-1` (local uncommitted fixes ready for owner review; **not** pushed, merged, or deployed in this audit)  
**Scope:** Independent Phase 1 — GEO quality & security audit only. Phase 2 — AEO has **not** been started.

> **Score Policy:** The internal GEO Readiness Score is **not** artificially raised and remains **`80 / 100`** (internal assessment only — **not** an official AI ranking score). Real progress beyond 80 requires owner legal confirmation, genuine test certificates, external account audits, and live post-deploy testing.

---

## 1. Real Issues Discovered & Fixed During This Independent Audit

1. **`robots.txt` RFC 9309 Disallow Inheritance Gap (HIGH — FIXED)**
   - **Finding:** Specific `User-agent:` groups do **not** inherit `Disallow:` directives from `User-agent: *`. All 14 explicit crawler groups (`Googlebot`, `Googlebot-Image`, `Bingbot`, `Applebot`, `DuckDuckBot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, `GPTBot`, `ClaudeBot`, `Google-Extended`) lacked explicit `Disallow: /api/` and `Disallow: /*.json$`.
   - **Fix:** Added both `Disallow: /api/` and `Disallow: /*.json$` to **every** explicit group in [robots.txt](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/public/robots.txt). Existing AI training permissions (`GPTBot`, `ClaudeBot`, `Google-Extended`: `Allow: /`) and auth/API security posture were preserved.
2. **Conflicting Unverified Director Names in JSON-LD (CRITICAL — REMOVED PENDING CONFIRMATION)**
   - **Finding:** `WebPage.creator` emitted `"Naresh Savaliya"` and `"Nikunj Savaliya"` across all **32** routes, contradicting [About.jsx](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/src/pages/About.jsx) (`"Naresh Patel"`).
   - **Fix:** Temporarily removed the `WebPage.creator` array from [SEO.jsx](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/src/components/common/SEO.jsx) (`savaliyaInSchemaCount`: `32` → `0`).
   - **Flagged for Owner Confirmation:** `About.jsx` lists `"Business Name": "FLORTEK INDUSTRIES PVT. LTD."`, `"Legal Status": "Partnership Firm"`, and `"GST No": "24AAHFF1407D1Z3"` (the 4th character of the PAN embedded in this GSTIN is `F`, which normally denotes a Firm/Partnership rather than a Company `C`). Please confirm exact legal status and registered director/partner names before re-adding to schema.
   - `foundingDate: "2017"` was kept because `"2017"` is visibly displayed on `About.jsx` and the Homepage badge; still confirm against registration documents.
3. **Unverified Hardcoded Prices / Stock in `/products` Schema (HIGH — FIXED)**
   - **Finding:** `productsSchema` in [Products.jsx](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/src/pages/Products.jsx) contained hardcoded `AggregateOffer` ranges (`₹950–₹22,000`), `offerCount`, and `availability: InStock` that do **not** appear on the visible `/products` cards (which use `Get Quote`).
   - **Fix:** Replaced `Product` + `AggregateOffer` items with accurate `ProductGroup` entries matching the 5 visible category tabs (`Manhole Covers`: 31, `Heavy Duty`: 33, `Recessed Covers`: 4, `Gulley Covers`: 17, `Moulded Gratings`: 3 — total **88** designs).
4. **Overwritten `sitemap.xml` `<lastmod>` Dates (MEDIUM — FIXED)**
   - **Finding:** All 32 routes previously showed `2026-12-30`, including unchanged static pages.
   - **Fix:** Updated [sitemap.xml](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/public/sitemap.xml) `<lastmod>` values from actual `git log -1 --format=%cs` dates per page component (`2026-07-08` through `2026-12-30`).

---

## 2. Completed Verification Checks (ALL 32 Routes)

| Check | Result |
|---|---|
| `npm run build` (`vite build && node scripts/prerender.mjs`) | **PASS** (exit `0`, built in `9.35s`, `32/32` routes prerendered) |
| Self-referencing canonical (`1` per route, exact match) | **PASS** (`32/32`, `routeFailuresCount: 0`) |
| `og:url` matches canonical | **PASS** (`32/32`) |
| Unique `<title>` across all 32 routes | **PASS** (`dupTitles: []`) |
| Unique `<meta name="description">` (`1` per route) | **PASS** (`dupDescs: []`) |
| Single valid JSON-LD `<script>` per route | **PASS** (`32/32`) |
| Unverified `Savaliya` creator names in JSON-LD | **PASS** (`0/32`) |
| Inflated `4.9` / `185` `aggregateRating` in JSON-LD | **PASS** (`0/32`) |
| Non-empty single `<h1>` per route | **PASS** (`32/32`, `h1MultiRoutes: []`) |
| No Suspense `Loading...` fallback in prerendered HTML | **PASS** (`32/32`) |
| Broken internal links / missing local PDFs & assets | **PASS** (`brokenInternalLinks: []`) |
| Missing `alt` attributes on prerendered `<img>` tags | **PASS** (`0`) |
| `sitemap.xml` `<image:loc>` files exist in `public/` | **PASS** (`missingSitemapImgs: []`) |
| `robots.txt` explicit `Disallow: /api/` & `/*.json$` on ALL groups | **PASS** (`15/15` User-agent groups verified) |
| Product database audit (`src/pages/Products.jsx`) | **PASS** (`88` total entries, `88` unique IDs, `0` duplicate IDs; **`50` with photos**, **`38` with `imageUrl: null`** awaiting owner photos) |
| Knowledge Centre claim check vs `src/data/dimensions.js` | **PASS** (`LoadClassesGuide.jsx`, `SizeSelectionGuide.jsx`, and `FRPvsRCCCovers.jsx` match published weights/sizes verbatim) |
| Branding, UI, redesigned `/products` & `/sizes`, enquiry flows | **PRESERVED** (no visual/CSS/layout/logo/photo/modal modifications made during this audit) |

---

## 3. Unverified Items (Cannot Be Tested From Local Build Sandbox)

- **Live HTTP status codes & response headers** (`200` vs `404`, `Content-Type` for `/llms.txt`, `/robots.txt`, `/pdfs/flortek-complete-size-chart.pdf`, `vercel.json` security headers) on production.
- **Interactive live-browser regression testing** (mobile/desktop viewport screenshots, Lighthouse/Core Web Vitals scores, live click tests of filters/carousels/WhatsApp/InquiryModal form submissions).
- **Live Google Rich Results Test / Schema Markup Validator** external URL checks.
- **Live AI Platform citation tests** (ChatGPT Search, Claude Web Search, Google AI Overviews/AI Mode, Perplexity, Microsoft Copilot) — remain marked `Not Tested` in [GEO_QUERY_TRACKER.csv](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/GEO_QUERY_TRACKER.csv).

---

## 4. Pending Owner Actions (Before Production Push / Phase 2)

1. Confirm official legal entity status (`Partnership Firm` vs `Pvt. Ltd.`) and director/partner names (`Naresh Patel` vs `Naresh Savaliya` / `Nikunj Savaliya`) for `About.jsx` and `SEO.jsx`.
2. Review and approve the 4 uncommitted audit fixes on `geo-phase-1` (`robots.txt`, `sitemap.xml`, `SEO.jsx`, `Products.jsx`) plus this report before merging/pushing to `main`.
3. Upload original photos for the remaining **38** `imageUrl: null` product cards in `Products.jsx`.
4. Upload valid ISO 9001:2015 and batch-specific EN 124 / static load-test report PDFs.
5. Complete Bing Webmaster Tools verification (click **Verify** after deploy) and submit `sitemap.xml` in Google Search Console & Bing Webmaster Tools.
6. Run manual mobile/desktop visual & Web Vitals checks in Chrome DevTools after deploy.
7. Explicitly authorize **Phase 2 — AEO** only after Phase 1 sign-off.
