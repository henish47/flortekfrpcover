# FLORTEK — Technical SEO Production Release Checklist (Phase 5)

## Pre-Release (Completed Locally)
- [x] Branch `technical-seo-phase-5` created cleanly from `local-seo-phase-4` (`dbcc4af`)
- [x] All prior branches (`main`, `geo-phase-1`, `aeo-phase-2`, `seo-phase-3`, `local-seo-phase-4`) untouched
- [x] Product images compressed via `sharp` (`38.82 MB → 22.08 MB`, `-43%`)
- [x] `NotFound.jsx` 404 route with `noindex, nofollow` wired in `src/App.jsx`
- [x] Tiered `Cache-Control`, `HSTS`, and `Content-Security-Policy-Report-Only` configured in `vercel.json`
- [x] `prefers-reduced-motion: reduce` added to `src/index.css`
- [x] `botcheck` honeypot added to all 5 Web3Forms forms
- [x] `scripts/quality-gate.mjs` added (`npm run quality-gate` passes with `0` errors / `0` warnings)
- [x] `npm run build` succeeds (`32/32` prerendered routes, `8.20s`)

## Pending Owner Approval & Post-Deploy Checks
- [ ] Approve merge of `technical-seo-phase-5` into `main` & push to GitHub/Vercel
- [ ] Run `npm audit` on a connected machine
- [ ] Verify live `Cache-Control`, `HSTS`, and `Content-Security-Policy-Report-Only` headers on production
- [ ] Verify PageSpeed Insights / Lighthouse scores on Mobile & Desktop
- [ ] Run interactive browser regression tests across `320px`–`1920px` viewports
- [ ] Confirm Web3Forms domain allowlisting in dashboard
- [ ] Confirm legal entity, partner/director names, founding date, and opening hours
- [ ] Click **Verify** in Bing Webmaster Tools (`msvalidate.01`) & submit `sitemap.xml` in GSC + Bing
- [ ] Decide on `src/utils/security.js` anti-debug interval (`300ms`) and `brochure.pdf` (`8.5 MB`) compression
