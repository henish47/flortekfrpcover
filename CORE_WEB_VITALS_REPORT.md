# FLORTEK — Core Web Vitals Optimization Report (Phase 5)

**Thresholds (Good):** `LCP ≤ 2.5s` | `INP ≤ 200ms` | `CLS ≤ 0.1`  
**Note:** Lab metrics and field metrics (CrUX 75th percentile) are strictly distinguished. **Live field CWV data is NOT YET AVAILABLE** in this offline sandbox.

## LCP Optimizations
- Existing header logo `/flortek_logo_2.webp` preload with `fetchpriority="high"` preserved.
- Non-blocking Google Fonts (`rel="preload"` + `onload` + `display=swap`) preserved.
- **43% image payload reduction** (`38.82 MB → 22.08 MB`, `-16.74 MB`) significantly reduces product & hero image transfer time on mobile networks.
- Build time improved (`9.17s → 8.20s`).

## INP Optimizations
- Route-based `React.lazy` code splitting preserved across all non-home pages (`38` JS chunks).
- Zero synchronous heavy tasks introduced in Phase 5; honeypot checks are O(1) DOM property reads.
- **Flagged:** `src/utils/security.js` runs `setInterval(antiDebug, 300)` invoking `new Function('debugger')`, which can cause periodic main-thread work and interferes with Chrome DevTools/Lighthouse. Left unchanged pending owner approval to keep or relax anti-inspect protection.

## CLS Optimizations
- Existing image dimensions and aspect ratios preserved; no layout-shifting banners or popups introduced.
- Added `@media (prefers-reduced-motion: reduce)` in `src/index.css`.

## Field Monitoring
- `@vercel/speed-insights` and `@vercel/analytics` remain active in `src/App.jsx` and `src/main.jsx` for post-deploy real-user CWV collection.
