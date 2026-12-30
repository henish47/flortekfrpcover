# FLORTEK — Baseline GEO Audit Report (Phase 1)

**Audit Date:** 2026-12-30  
**Website:** `https://www.flortekfrpcover.com/`  
**Industry:** Fiber Reinforced Polymer (FRP) / Composite Manhole Covers & Drainage Products  
**Scope:** Phase 1 — Generative Engine Optimization (GEO) foundational audit only (no Phase 2 AEO campaign).  
**Git Branch:** `geo-phase-1`

> **Scoring Disclaimer:** The GEO Readiness Score below is an **internal readiness assessment** based strictly on verified repository and technical findings. It is **not** an official ranking score from OpenAI, Anthropic, Google, Perplexity, or Microsoft.

---

## 1. Baseline Internal GEO Readiness Score

| Category | Max Points | Baseline Score | Evidence / Key Finding |
|---|---:|---:|---|
| **AI Crawler Accessibility** | 20 | 12 | `robots.txt` allowed `Googlebot`/`Bingbot`/`GPTBot`/`ClaudeBot`/`Google-Extended` via wildcard or explicit rules, but lacked explicit search-retrieval crawler directives (`OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`) and explicit `Allow` paths for `/pdfs/`, `/brochure.pdf`, and `/llms.txt`. |
| **Content Accessibility & Rendering** | 15 | 13 | Build-time SSR prerendering (`scripts/prerender.mjs`) already generated static HTML for all 29 routes in `public/sitemap.xml` with `<h1>`, body text, and SEO metadata. No JS-disabled blocker on prerendered routes. |
| **Brand Entity Consistency** | 15 | 9 | **Critical discrepancy detected:** `src/pages/About.jsx` lists `"CEO / Director": "Naresh Patel"` and `"Legal Status": "Partnership Firm"` alongside `"Business Name": "FLORTEK INDUSTRIES PVT. LTD."`, whereas `src/components/common/SEO.jsx` JSON-LD lists `"Naresh Savaliya"` (`Co-Founder & Managing Director`) and `"Nikunj Savaliya"` (`Co-Founder & Director`). |
| **Product Information Quality** | 15 | 12 | `src/pages/Products.jsx` contains **88 verified product entries** across 5 categories with clean images in `public/images/catalog/`. `/sizes` provides searchable dimension tables and a combined 4-page PDF (`public/pdfs/flortek-complete-size-chart.pdf`). Gap: lacked dedicated technical articles covering B125/C250/D400 load classes, clear-opening sizing, and balanced FRP vs RCC comparisons. |
| **Structured Data Validity** | 10 | 7 | Single clean `@graph` JSON-LD per route via `react-helmet-async` with inflated `aggregateRating` already removed and accurate Thu–Tue hours. Missing `foundingDate`, `contactPoint`, `knowsAbout`, and full `hasOfferCatalog` coverage (`Recessed Covers`, `Moulded Gratings`). `BreadcrumbList` Home URL lacked trailing slash vs canonical. |
| **Original Technical Evidence** | 10 | 6 | Official 10-page brochure (`public/brochure.pdf`), combined 4-page size chart PDF (`public/pdfs/flortek-complete-size-chart.pdf`), and 30 real catalog photos exist. Missing: uploaded third-party EN 124 / ISO 9001:2015 certificate PDFs, batch load-test reports, and documented factory/project case studies. |
| **Genuine External Authority** | 10 | 4 | YouTube, Instagram, and WhatsApp links exist on-site. External directory/authority consistency (Google Business Profile, Bing Places, IndiaMART, LinkedIn, trade citations) could not be programmatically audited or modified without account access. |
| **Monitoring & Measurement Readiness** | 5 | 2 | GA4 tag (`G-W2YPL6KZQB`) is present in `index.html`. No verified Bing Webmaster Tools / IndexNow integration, AI referral tracking segment, or repeatable 50+ query tracker existed. |
| **TOTAL** | **100** | **65 / 100** | Solid prerendered foundation with clear gaps in entity verification, AI crawler explicit rules, structured data richness, and technical evidence. |

---

## 2. Prioritized Issues List

### Critical
1. **Entity / Leadership / Legal Status Conflict** (`src/pages/About.jsx` vs `src/components/common/SEO.jsx`)
   - `About.jsx`: `"CEO / Director": "Naresh Patel"`, `"Legal Status": "Partnership Firm"`, `"Business Name": "FLORTEK INDUSTRIES PVT. LTD."`, `"GST No": "24AAHFF1407D1Z3"`.
   - `SEO.jsx`: `"Naresh Savaliya"` (Co-Founder & Managing Director), `"Nikunj Savaliya"` (Co-Founder & Director).
   - **Impact:** AI search engines cross-referencing entity attributes receive contradictory director names and legal entity types. Requires **owner confirmation** before changing either file.

### High
2. **Incomplete Explicit AI Search Crawler Policy & PDF/llms.txt Access** (`public/robots.txt`, `vercel.json`)
   - No explicit rules for `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`.
   - No explicit `Allow: /pdfs/`, `Allow: /brochure.pdf`, or `Allow: /llms.txt`.
   - `vercel.json` rewrite exclusion regex did not exclude `llms.txt`.
3. **Missing Public Technical Evidence Documents**
   - Site references BS EN 124 and ISO 9001:2015, but PDF copies of current certificates and batch load-test reports are not hosted in `public/` with descriptive HTML summaries.
4. **No Repeatable AI Visibility Monitoring Baseline**
   - Live testing across ChatGPT, Claude, Gemini, Perplexity, and Bing AI could not be executed from this environment without account/API access. No structured query tracker existed.

### Medium
5. **Structured Data Enrichment Opportunities** (`src/components/common/SEO.jsx`)
   - Missing `foundingDate: "2017"`, `contactPoint` entries, `knowsAbout` manufacturing terms, `Recessed Covers` & `Moulded Gratings` in `hasOfferCatalog`.
   - `BreadcrumbList` Home `item` lacked trailing slash (`https://www.flortekfrpcover.com` vs canonical `https://www.flortekfrpcover.com/`).
6. **Knowledge Centre Technical Coverage Gaps** (`src/pages/blog/`)
   - Existing 8 blog articles lacked dedicated, citation-ready engineering references for:
     - B125 vs C250 vs D400 Load Classes (with exact FLORTEK weights & compliance disclaimer)
     - FRP Manhole Cover Size Selection Guide (Outer Frame vs Clear Opening)
     - Balanced FRP vs RCC Manhole Covers comparison
7. **Stale Sitemap `<lastmod>` Dates** (`public/sitemap.xml`)
   - All 29 routes still showed `2026-12-10` instead of `2026-12-30`.

### Low
8. **Anti-Inspect JavaScript Listener** (`index.html` lines 42–69)
   - Blocks right-click, `F12`, `Ctrl+U`, `Ctrl+S` in interactive browsers. Does not block search/AI crawlers fetching prerendered HTML, but may reduce usability for engineers attempting to copy specifications or save PDFs. Left unchanged per UI/behavior preservation rules; flagged for owner review.
9. **Inaccessible External Verification Portals**
   - Google Search Console, Bing Webmaster Tools, and IndexNow API key require owner credentials.

---

## 3. Baseline Inventory Summary
- **Framework:** Vite 7.3 + React SPA with build-time SSR prerendering (`vite build && node scripts/prerender.mjs`)
- **Hosting:** Vercel (`vercel.json` with `cleanUrls: true`, `trailingSlash: false`)
- **Total Product Entries Verified:** `88` in `src/pages/Products.jsx` across 5 categories
- **Existing Product Photos:** `30` clean-named real images in `public/images/catalog/` plus category images in `public/images/`
- **Public PDFs:** `public/pdfs/flortek-complete-size-chart.pdf` (4 pages, 305 KB) and `public/brochure.pdf` (10 pages)
- **Prerendered Routes (Baseline):** `29` (expanded to `32` after Phase 1 implementation)
- **Analytics:** Google Analytics (`G-W2YPL6KZQB`)
