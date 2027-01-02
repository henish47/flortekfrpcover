# FLORTEK — Performance Baseline Report (Phase 5)

**Date:** 2027-01-02  
**Environment:** Windows local build (`vite v7.3.0`, Node.js, offline sandbox — no live network)

## Measured Local Baseline (`dbcc4af` before Phase 5 edits)
- **Build + Prerender Time:** `9.17s` (`32/32` routes)
- **Total JS Bundle (`dist/assets/*.js`):** `937.44 KB` (uncompressed, 37 chunks)
- **Total CSS Bundle (`dist/assets/*.css`):** `63.60 KB` (uncompressed, 1 file; `10.94 KB` gzip)
- **Largest JS Chunks:**
  - `vendor-react`: `261.56 KB` (`84.79 KB` gzip)
  - `index`: `144.45 KB` (`37.93 KB` gzip)
  - `vendor-motion`: `77.81 KB` (`25.28 KB` gzip)
  - `SizeChartPage`: `60.41 KB` (`12.65 KB` gzip)
  - `Products`: `53.53 KB` (`11.90 KB` gzip)
  - `vendor-others`: `39.36 KB` (`14.50 KB` gzip)
- **Public Images (`public/images/`):** `85` files scanned (`84` image files), **`38.82 MB` total**, `50` files > `250 KB`
- **Other Large Public Assets:**
  - `public/brochure.pdf`: `8,499.2 KB` (`8.5 MB`)
  - `public/flortek_logo_2.webp`: `63 KB` (`2688×864`)
  - `public/Favicon icon.png`: `56 KB` (`800×800`)

## Unavailable Measurements (Honest Status)
- **Google PageSpeed Insights / CrUX field metrics:** Not available (offline sandbox; requires deployed production URL & real-user traffic).
- **Lighthouse CLI scores:** `lighthouse` CLI is not installed globally in this environment (Chrome & Edge binaries are present locally at `C:\Program Files\Google\Chrome\Application\chrome.exe` and `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`).
