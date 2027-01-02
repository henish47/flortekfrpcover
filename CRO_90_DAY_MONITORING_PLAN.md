# FLORTEK — 90-Day CRO Monitoring Plan (Phase 7)

## Days 1–30: Baseline & Verification
- Verify live GA4 events (`generate_lead`, `quote_form_error`, `whatsapp_click`, `phone_click`, `quote_click`) in GA4 DebugView.
- Verify mobile sticky bar usability across real iOS/Android devices.
- Track real enquiries in a **private** copy of `CRO_LEAD_TRACKER.csv` (never commit customer PII to Git).

## Days 31–60: Optimize High-Friction Points
- Review `quote_form_error` frequency and mobile drop-offs.
- Evaluate whether bulk contractors request multi-product quote list support.
- Update product photos (38 remaining) and ISO/EN 124 PDFs to reduce trust friction.

## Days 61–90: Commercial Evaluation
- Compare offline quotations issued vs confirmed orders against website channels.
- Run one evidence-backed A/B test from `CRO_AB_TESTING_PLAN.md` if traffic supports reliable conclusions.
