# FLORTEK — 90-Day AEO Monitoring Plan (Phase 2)

**Date:** 2026-12-30  
**Complements:** [GEO_90_DAY_MONITORING_PLAN.md](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/GEO_90_DAY_MONITORING_PLAN.md) (Phase 1 GEO monitoring preserved).

## KPIs
- Question-based search impressions & clicks (Google Search Console regex filter: `^(what|which|how|why|where|can|does|is)\b`).
- Featured snippet / People Also Ask appearances (where verifiable in GSC & fresh-session SERPs).
- AI citations & answer accuracy across [AEO_QUESTION_BANK.csv](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/AEO_QUESTION_BANK.csv).
- Engagement on `/faq`, `/sizes#smart-product-selector`, and `/blog/*` guides in GA4 (`G-W2YPL6KZQB`).
- Quotation enquiries (`InquiryModal` + WhatsApp clicks) originating from answer pages.

## Cadence
- **Days 1–30:** Deploy `aeo-phase-2` (after owner approval), submit/re-inspect `/faq`, `/sizes`, and `/blog/*` in GSC & Bing Webmaster Tools, record fresh-session baseline for top 50 questions in `AEO_QUESTION_BANK.csv`.
- **Days 31–60:** Review GSC question queries for real phrasing gaps; refine `src/data/aeoFaqs.js` answers; add owner-confirmed warranty/MOQ/certificate links.
- **Days 61–90:** Re-run the full 105-question bank in fresh sessions; compare citation rate, answer accuracy, and enquiry conversions vs baseline; decide whether to authorize Phase 3.
