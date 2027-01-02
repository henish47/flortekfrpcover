# FLORTEK — 90-Day AI Visibility Monitoring Plan (Phase 1)

**Date:** 2026-12-30  
**Tools:** Free & official platforms only — Google Search Console (GSC), Bing Webmaster Tools, Google Analytics 4 (`G-W2YPL6KZQB`), Vercel/server access logs, and [GEO_QUERY_TRACKER.csv](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/GEO_QUERY_TRACKER.csv).

---

## 1. Core KPIs to Track

| KPI | Source | Target / Notes |
|---|---|---|
| Indexed Public URLs | GSC + Bing Webmaster Tools | All 32 canonical sitemap URLs indexed |
| Structured Data Validity | Google Rich Results Test + Schema Markup Validator | 0 critical errors on homepage, `/products`, `/sizes`, `/blog/*` |
| AI Brand Mention Frequency | Fresh-session manual runs in `GEO_QUERY_TRACKER.csv` | Track branded vs non-branded separately |
| AI Official URL Citation Count | `GEO_QUERY_TRACKER.csv` + Bing AI Performance report | Count unique `flortekfrpcover.com` URLs cited |
| Factual Accuracy of AI Mentions | Manual spot-check against `About.jsx`, `dimensions.js`, `SEO.jsx` | Verify name, Rajkot location, hours, phone, load ratings |
| AI Referral Sessions | GA4 (`chatgpt.com`, `perplexity.ai`, `claude.ai`, `copilot.microsoft.com`, `gemini.google.com`) | Create a custom channel/segment filter |
| Enquiries from AI Referrals | GA4 conversion events + `InquiryModal` / WhatsApp clicks | Track real B2B leads separately from raw traffic |
| Verified Bot Crawl Activity | Hosting/CDN logs | Confirm `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot` receive HTTP `200` |

---

## 2. Cadence

### Days 1–30 (Baseline & Indexing)
- Merge/deploy `geo-phase-1` after owner approval.
- Submit `https://www.flortekfrpcover.com/sitemap.xml` in GSC and Bing Webmaster Tools.
- Verify `/robots.txt`, `/llms.txt`, and `/pdfs/flortek-complete-size-chart.pdf` return HTTP `200` with correct `Content-Type` (`text/plain`, `application/pdf`).
- Run first **baseline pass** of all 55 queries in `GEO_QUERY_TRACKER.csv` in fresh, incognito/non-personalized sessions across accessible AI platforms.
- Resolve the legal entity / director name conflict and upload ISO/EN 124 certificate PDFs.

### Days 31–60 (Authority & Evidence Expansion)
- Publish next 2–3 Knowledge Centre articles requiring owner inputs (Manufacturing & QC Process, What Are FRP Manhole Covers?, Maintenance Guide).
- Audit and align NAP details across Google Business Profile, Bing Places, IndiaMART, LinkedIn, Instagram, and YouTube.
- Review GA4 AI referral traffic and Bing AI Performance citations; spot-check top 20 non-branded queries.

### Days 61–90 (Measurement & Optimization Review)
- Re-run all 55 queries in `GEO_QUERY_TRACKER.csv` under the same fresh-session conditions and compare vs Day 1–30 baseline.
- Identify which pages get cited most frequently and where factual corrections are needed.
- Summarize findings in a 90-day review note and decide whether to authorize **Phase 2 — AEO**.

---

## 3. Testing Protocol Rules
- Always separate **branded** vs **non-branded** queries.
- Never rely on a single personalized chat history as proof of visibility.
- Record **date**, **platform/model**, **search mode**, **exact query**, **cited URL**, **accuracy**, and **other manufacturers mentioned**.
- Leave inaccessible platforms marked `Not Tested` — never estimate or fabricate results.
