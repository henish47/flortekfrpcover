# FLORTEK — Technical SEO Owner Actions (Phase 5)

## New Phase 5 Owner Decisions & Actions
1. **Run `npm audit` on an internet-connected machine** to inspect dependency advisories (sandbox had no registry access).
2. **Run PageSpeed Insights / Lighthouse** post-deploy on `/`, `/products`, `/sizes`, `/faq`, and `/contact` and record baseline live CWV metrics.
3. **Decide on `src/utils/security.js` anti-debug loop (`setInterval(300)`):** Keeping `new Function('debugger')` prevents removing `'unsafe-eval'` from CSP and pauses Chrome DevTools/Lighthouse.
4. **Compress `public/brochure.pdf` (`8.5 MB`)** if an approved lighter PDF version is available.
5. **Review `Content-Security-Policy-Report-Only` console reports** post-deploy before switching to enforced `Content-Security-Policy`.
6. **Optional Cleanup:** Remove unused `three`, `@react-three/fiber`, `@react-three/drei` dependencies and `Hero3D.jsx` when ready.
7. **Interactive Browser & Screen-Reader Check:** Test 320px–1920px viewports, product search/filters, Smart Product Selector, InquiryModal prefill, FAQ search, and WhatsApp links on Vercel Preview URL.

## Preserved Owner Actions from Phases 1–4
- Legal entity (`PVT. LTD.` vs `Partnership Firm` — GST `24AAHFF1407D1Z3`), director/partner names (`Naresh Patel` vs removed `Savaliya` names), `foundingDate: "2017"`, and opening hours (`Thu–Tue` vs `Mon–Sat`).
- Upload **38** missing original product photographs (`50/88` currently have photos).
- Upload valid **ISO 9001:2015** and **EN 124 / load-test report PDFs**.
- Web3Forms dashboard domain allowlisting for `flortekfrpcover.com`.
- Verify Bing Webmaster Tools (`msvalidate.01`), submit `sitemap.xml` in GSC & Bing, verify Google Business Profile & Bing Places, and audit IndiaMART/Justdial/TradeIndia/social profiles.
- Confirm warranty, MOQ, dealer, and export policies.
- Approve real `/privacy-policy` and `/terms-of-service` pages.
- Approve merging branches (`dcd1bcd` → `e8f671b` → `335d261` → `dbcc4af` → Phase 5) to `main` and pushing/deploying.
