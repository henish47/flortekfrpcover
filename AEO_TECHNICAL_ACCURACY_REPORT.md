# FLORTEK — AEO Technical Accuracy & Source-of-Truth Report

**Date:** 2026-12-30  
**Single Sources of Truth:**
- Dimensions & weights: `src/data/dimensions.js`
- 88 product entries: `src/pages/Products.jsx` (`50` with photos, `38` with `imageUrl: null`)
- Centralized FAQ answers: `src/data/aeoFaqs.js` (**34** questions across 9 categories)

---

## 1. Classification of Claims

| Claim Category | Classification | Notes |
|---|---|---|
| Product counts (31 / 33 / 4 / 17 / 3 = 88) | Verified from existing product data | Matches `Products.jsx` category tabs |
| Outer/inner frame sizes, weights, tray depths (35/65 mm), grating mesh (38×38 mm) | Verified from existing product data | Matches `dimensions.js` verbatim |
| Working hours (Thu–Tue 09:00–18:00, Closed Wed), address, phones, email | Verified from existing site data | Matches `SEO.jsx` & `Contact.jsx` |
| EN 124 general class definitions (B125/C250/D400 test loads & zones) | Verified from official external standard definitions | Explicitly notes tonnage ≠ automatic certification |
| Legal entity status (`PVT. LTD.` vs `Partnership Firm` / GST `F` char) | **Pending owner confirmation** | Flagged since Phase 1 |
| Director / partner names (`Naresh Patel` vs removed `Savaliya` names) | **Pending owner confirmation** | Unverified names remain removed from JSON-LD |
| `foundingDate: "2017"` | **Pending owner confirmation** | Shown on visible `About.jsx` & Home badge |
| Service life ("30+ years"), custom tooling MOQ, dealer terms, export markets/lead times | **Pending owner confirmation** | Legacy `30+ years` guarantee replaced with accurate conditional wording |
| Batch-specific EN 124 / ISO 9001:2015 PDFs | **Pending owner upload** | Not present in `public/` |

## 2. Structured Data Policy Compliance
- `FAQPage` schema on `/faq` matches visible `<details>/<summary>` questions and answers 1:1.
- Explicitly documented in code & reports that Google restricts FAQ rich results largely to government/healthcare sites; **no guaranteed rich results claimed**.
- Zero fabricated prices, offers, SKUs, availability, reviews, or ratings added.
