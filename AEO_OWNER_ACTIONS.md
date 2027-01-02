# FLORTEK — AEO Owner Actions & Pending Confirmations

**Date:** 2026-12-30  
**Status:** Retained from Phase 1 GEO + Phase 2 AEO additions (none falsely marked complete).

1. **Legal Entity Status & Leadership Names (Blocker):** Confirm `PVT. LTD.` vs `Partnership Firm` (`GST 24AAHFF1407D1Z3`, 4th char `F`), director/partner names (`Naresh Patel` vs removed `Naresh Savaliya` / `Nikunj Savaliya`), and `foundingDate: "2017"`.
2. **Evidence & Certificates:** Upload current ISO 9001:2015 certificate PDF and batch-specific EN 124 / static load-test reports.
3. **Commercial Policies Confirmation:** Confirm exact warranty / service-life statement, custom-mould MOQs, dealer/distributor onboarding terms, and verified export countries/timelines.
4. **Missing Product Photos:** Upload original photos for the remaining **38** `imageUrl: null` entries in `src/pages/Products.jsx`.
5. **Web3Forms Security:** Enable domain allowlisting & anti-spam rules in the Web3Forms dashboard (and optionally add a `botcheck` honeypot field in a follow-up PR).
6. **External Testing & Monitoring:**
   - Run Chrome DevTools mobile/desktop regression + Lighthouse on the Vercel Preview URL.
   - Complete Bing Webmaster Tools verification (`msvalidate.01` already live on `main` from `5c9f207`).
   - Run fresh-session tests on ChatGPT, Gemini, Claude, Perplexity, Bing Copilot, and Google Search using `AEO_QUESTION_BANK.csv`.
7. **Git Approval:** Approve merge/push of `aeo-phase-2` only after reviewing this report. Do **not** start Phase 3 automatically.
