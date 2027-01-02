# FLORTEK — Final Lighthouse & Core Web Vitals Report

**Status:** **NOT RUN IN CLI (Lighthouse CLI not installed in offline sandbox)**  
No fabricated scores reported.

## Verified Payload Improvements in This Release
- Removing inline anti-inspect `<script>` reduced `dist/index.html` from **`3.54 kB → 2.44 kB (-31%)`**.
- Removing `src/utils/security.js` eliminated the continuous `300ms` `new Function('debugger')` loop and reduced `index-*.js` (`149.17 → 147.46 kB`) and total build JS (`945.07 → 943.40 KB`).
- Phase 5 `sharp` image compression saved **`16.74 MB (-43%)`** across 58 product images.
- Production build + 32-route prerender completes in **`8.18s`**.

## Run After Preview Deploys
Test `/`, `/products`, `/sizes`, `/faq`, and `/contact` in Chrome DevTools → **Lighthouse** (DevTools now works cleanly without anti-debug interference!).
