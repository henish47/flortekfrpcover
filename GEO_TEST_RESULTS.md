# FLORTEK — GEO Test & Verification Results (Phase 1)

**Test Date:** 2026-12-30  
**Branch:** `geo-phase-1`  
**Build Command:** `npm run build` (`vite build && node scripts/prerender.mjs`)

---

## 1. Production Build & SSR Prerendering
- **Result:** **PASS** (Exit code `0`, `built in 9.53s`, `Successfully prerendered 32 routes.`)
- **All 32 Routes Prerendered:** 29 existing routes + 3 new Knowledge Centre guides:
  - `/blog/b125-vs-c250-vs-d400-load-classes`
  - `/blog/frp-manhole-cover-size-selection-guide`
  - `/blog/frp-vs-rcc-manhole-covers`

---

## 2. Prerendered HTML, Canonical & JSON-LD Validation

Verified by reading built HTML directly from `dist/` (JavaScript disabled / raw crawler view):

| File | Canonicals | Descriptions | JSON-LD Scripts | Valid JSON | `foundingDate: "2017"` | `contactPoint` | `knowsAbout` | Breadcrumb Home Trailing Slash | `<h1>` |
|---|---:|---:|---:|---|---|---|---|---|---|
| `dist/index.html` | 1 | 1 | 1 | PASS | true | true | true | true | `Engineering Structural Strength. Heavy-duty composite covers tested up to 40T` |
| `dist/products/index.html` | 1 | 1 | 1 | PASS | true | true | true | true | `Engineered Designs` |
| `dist/sizes/index.html` | 1 | 1 | 1 | PASS | true | true | true | true | `Product Sizes & Specifications` |
| `dist/blog/b125-vs-c250-vs-d400-load-classes/index.html` | 1 | 1 | 1 | PASS | true | true | true | true | `B125 vs C250 vs D400 Load Classes Explained` |
| `dist/blog/frp-manhole-cover-size-selection-guide/index.html` | 1 | 1 | 1 | PASS | true | true | true | true | `FRP Manhole Cover Size Selection Guide` |
| `dist/blog/frp-vs-rcc-manhole-covers/index.html` | 1 | 1 | 1 | PASS | true | true | true | true | `FRP vs RCC Manhole Covers` |

**`@graph` Types Verified:**
- `dist/index.html`: `WebSite`, `["Organization","Manufacturer"]`, `LocalBusiness`, `WebPage`, `FAQPage`
- `dist/products/index.html`: `WebSite`, `["Organization","Manufacturer"]`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `ItemList`, `FAQPage`
- `dist/sizes/index.html`: `WebSite`, `["Organization","Manufacturer"]`, `LocalBusiness`, `WebPage`, `BreadcrumbList`
- All 3 new blog guides: `WebSite`, `["Organization","Manufacturer"]`, `LocalBusiness`, `WebPage`, `BreadcrumbList`, `TechArticle`

---

## 3. Static Asset & Crawler Config Checks

| Check | Result |
|---|---|
| `dist/robots.txt` exists | `true` |
| `robots.txt` includes `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot` | `true` |
| `dist/llms.txt` exists | `true` |
| `dist/sitemap.xml` exists | `true` |
| `dist/sitemap.xml` `<loc>` count | `32` |
| `dist/pdfs/flortek-complete-size-chart.pdf` exists | `true` |
| `dist/brochure.pdf` exists | `true` |

---

## 4. Not Tested in This Environment (Pending Post-Deploy / Owner Access)
- **Live HTTP status / `Content-Type` headers** on Vercel production URLs (not deployed from `geo-phase-1`).
- **Google Search Console / Bing Webmaster Tools / IndexNow** submissions (requires owner account credentials).
- **Live AI Platform Citation Tests** (ChatGPT Search, Claude Web Search, Google AI Overviews/AI Mode, Perplexity, Copilot) — logged as `Not Tested` in `GEO_QUERY_TRACKER.csv`.
- **Google Rich Results Test / Schema Markup Validator** live URL scan (run after production deploy).
