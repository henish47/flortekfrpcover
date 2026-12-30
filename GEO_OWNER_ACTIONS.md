# FLORTEK — Owner Action Items & Approvals (Phase 1)

**Date:** 2026-12-30  
**Purpose:** Items requiring owner verification, genuine business documents, or external account access before publishing or proceeding to Phase 2.

---

## 1. Critical Legal & Entity Verification (High Priority)
- [ ] **Resolve Director Name Discrepancy:**
  - `src/pages/About.jsx` currently states `"CEO / Director": "Naresh Patel"`.
  - `src/components/common/SEO.jsx` JSON-LD currently states `"Naresh Savaliya"` (`Co-Founder & Managing Director`) and `"Nikunj Savaliya"` (`Co-Founder & Director`).
  - **Action:** Confirm the exact legal names and titles to display consistently across both visible HTML and JSON-LD.
- [ ] **Resolve Legal Entity Status Discrepancy:**
  - `src/pages/About.jsx` lists `"Business Name": "FLORTEK INDUSTRIES PVT. LTD."` alongside `"Legal Status": "Partnership Firm"` and `"GST No": "24AAHFF1407D1Z3"`.
  - **Action:** Confirm whether the registered legal entity is a Private Limited Company (`Pvt. Ltd.`) or a Partnership Firm so all schema, footer, and directory profiles match GST/MCA records.

---

## 2. Genuine Technical Evidence Uploads (Recommended)
- [ ] **ISO 9001:2015 Certificate PDF** (current valid certificate, redacting any private internal info if needed).
- [ ] **BS EN 124 / Static Load-Test Reports** (batch-specific third-party test reports matching B125, C250, and D400 covers).
- [ ] **Factory & Manufacturing Process Photos** (compression molding press, raw materials, QC inspection, load testing rig).
- [ ] **Approved Project Case Studies** (real project names/locations, photos, and written customer permission where client names are shown).
- [ ] **Confirm Molding Process** (handmade vs SMC/BMC/compression molding) for draft Article #4 (`Handmade vs Machine-Made FRP Covers`).

---

## 3. External Search & AI Visibility Accounts
- [ ] **Google Search Console (GSC):** Verify `https://www.flortekfrpcover.com/`, submit `https://www.flortekfrpcover.com/sitemap.xml`, and inspect prerendered URLs.
- [ ] **Bing Webmaster Tools:** Import from GSC or verify domain directly; monitor the **AI Performance / Copilot** reports.
- [ ] **IndexNow Integration:** Generate a free IndexNow key file in `public/` and notify Bing/participating engines after content updates.
- [ ] **External Profile Consistency Audit (NAP = Name, Address, Phone, Hours):**
  - Google Business Profile (confirm Thursday–Tuesday 09:00–18:00, Closed Wednesday; both phone numbers)
  - Bing Places
  - IndiaMART
  - LinkedIn Company Page
  - Instagram (`@flortek_frp_manhole_cover`)
  - YouTube (`@flortekindustries7143`)

---

## 4. Technical Approvals Before Deployment
- [ ] Review changes on git branch `geo-phase-1` (do **not** push or deploy without approval).
- [ ] Optional: Decide whether to keep or remove the anti-inspect right-click/`F12`/`Ctrl+U` blocker in `index.html` (lines 42–69). Removing it improves usability for engineers copying dimensions or saving PDFs.
- [ ] Approve merge of `geo-phase-1` into `main` and Vercel production deployment.
- [ ] Explicitly authorize **Phase 2 — AEO** only after Phase 1 verification is complete.
