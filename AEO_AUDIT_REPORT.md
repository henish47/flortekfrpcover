# FLORTEK — Baseline AEO Audit Report (Phase 2)

**Audit Date:** 2026-12-30  
**Branch:** `aeo-phase-2` (branched from verified GEO checkpoint `dcd1bcd` on `geo-phase-1`)  
**Phase 1 GEO Score (Preserved):** `80 / 100` (internal assessment only)  
**Scope:** Phase 2 — Answer Engine Optimization (AEO) only.

> **Disclaimer:** Internal AEO Readiness Scores are transparent repository-based readiness assessments — **not** official ranking scores from Google, Bing, OpenAI, Anthropic, or Perplexity. No guaranteed featured snippets, AI citations, or rankings are claimed.

---

## 1. Baseline Internal AEO Readiness Score

| Category | Max | Baseline | Evidence |
|---|---:|---:|---|
| Customer Question Coverage | 20 | 9 | Only 10 generic FAQs on `/faq`; lacked size measurement, recessed/gulley/grating, dealer/distributor, and export questions. |
| Direct Answer Quality | 20 | 12 | 3 strong GEO Knowledge Centre guides existed (`B125/C250/D400`, `Size Selection`, `FRP vs RCC`), but FAQ answers contained unverified claims (`30+ years` guaranteed, implied blanket EN 124 compliance). |
| Technical Accuracy & Evidence | 20 | 12 | `dimensions.js` & 88 product entries accurate, but certificate/load-test PDFs and entity confirmation remained pending. |
| Answer Accessibility | 15 | 6 | **Critical AEO Flaw:** `FAQAccordion.jsx` used Framer Motion conditional rendering (`{isOpen && ...}`) with `activeIndex = null`, meaning **0 of 10 FAQ answers appeared in prerendered static HTML**. |
| Product Selection Usefulness | 10 | 5 | `/products` had great filters & search, but `/sizes` lacked an application-based Quick Cover Selector with engineer disclaimer. |
| Structured Data & Internal Linking | 10 | 7 | Strong Phase 1 `Organization`/`LocalBusiness`/`CollectionPage`/`ItemList`/`TechArticle` graph, but FAQs lacked deep-link IDs and contextual internal links. |
| Monitoring Readiness | 5 | 3 | Phase 1 `GEO_QUERY_TRACKER.csv` existed (55 queries), lacked a 100+ question AEO bank. |
| **TOTAL** | **100** | **54 / 100** | Strong GEO foundation, major AEO gap in prerendered FAQ answer accessibility and question breadth. |

---

## 2. Key Baseline Findings
1. **Zero FAQ Answer Text in Static HTML (Critical):** Crawlers reading `dist/faq/index.html` or `dist/index.html` without executing JS could see FAQ `<button>` questions, but **none of the answers**.
2. **Unverified Absolute Claims in Legacy FAQ (High):** Legacy `FAQAccordion.jsx` stated `"longevity (30+ years)"`, `"designed for a service life exceeding 30 years"`, and `"conforming to international BS EN 124 load standards"` without batch-test caveats.
3. **Missing Categories & Deep Links (High):** No search box, category tabs, `#id` deep links, or related product/guide links on `/faq`.
4. **No Schematic Scale Disclaimer on `/sizes` (Medium):** Needed explicit note that Top View SVG diagrams are schematic and not to scale.
5. **No Application-Based Product Selection Helper (Medium):** Buyers unsure which category matches pedestrian vs driveway vs kerbside vs truck traffic had no guided filter referencing `src/data/dimensions.js`.
