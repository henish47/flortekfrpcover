# FLORTEK — Performance Before & After Measurements

> **Note:** Lighthouse CLI and Chrome remote debugging are not available in this sandbox environment. Therefore, **after-fix Lighthouse scores are NOT fabricated** and are marked **Pending Owner Re-Run** on the updated preview URL. All byte savings below are directly measured from disk assets and build output.

---

## 1. Measured Asset Payload Savings (Before vs After)

| Asset Group | Before (Original) | After (Optimized Derivative) | Measured Reduction |
| --- | :---: | :---: | :---: |
| Header/Footer Logo (`flortek_logo_2.webp`) | `62.8 KB` (`2688×864`) | `3.4 KB` (`320w`) / `6.6 KB` (`640w`) | **-94.6%** / **-89.5%** |
| Favicon (`Favicon icon.png` → `favicon-64.png`) | `56.5 KB` (`800×800`) | `1.5 KB` (`64×64`) | **-97.4%** |
| 6 Hero Thumbnails (`4543585`) | `1,699.0 KB` | `5.6 KB` (`96×96` WebP) | **-99.7%** |
| Hero Slide 0 (`hero-d400-40t.webp`, `4543585`) | `96.3 KB` | `23.1 KB` | **-76.0%** |
| Hero Slides 1–5 (5 slides, `640w` WebP) | `1,602.9 KB` | `98.1 KB` | **-93.9%** |
| 6 Category Gallery Cards (`Home.jsx`) | `1,707.6 KB` | `29.9 KB` (`240w`) / `82.4 KB` (`480w`) | **-98.2%** / **-95.2%** |

### Individual Gallery Card Breakdown

| Card | Source Dimensions | Orig KB | `240w` WebP KB | `480w` WebP KB | Savings (`240w`) |
| --- | :---: | :---: | :---: | :---: | :---: |
| Square 2.5T (`FRP-24x24-2.5T-FW.png`) | `1182×1200` | `403.5` | `6.2` | `16.3` | **-98.5%** |
| C250 25T (`900 X 900_124_C250.PNG`) | `1200×1200` | `304.2` | `5.4` | `15.0` | **-98.2%** |
| B125 12.5T (`FRP 600 BS EN_124_B125.png`) | `1200×1200` | `442.8` | `6.8` | `18.7` | **-98.5%** |
| D400 40T (`FRP-600x600-D400-FLORTEK.jpg`) | `1024×1024` | `96.3` | `5.3` | `15.1` | **-94.5%** |
| Gully 5T (`GULLY COVER-5T-500x500-GRAY.png`) | `1200×1182` | `379.4` | `4.1` | `11.3` | **-98.9%** |
| Recessed 2.5T (`RECESS COVER _ 450X450_2.5T_GRAY.jpg`) | `1145×1200` | `81.4` | `2.1` | `6.0` | **-97.4%** |

---

## 2. Build Bundle Metrics (`npm run quality-gate`)

| Metric | Previous (`4543585`) | Current Build | Budget | Status |
| --- | :---: | :---: | :---: | :---: |
| Total JS (`dist/assets/*.js`, uncompressed) | `943.78 KB` | `942.21 KB` | `1,200 KB` | PASS |
| Total CSS (`dist/assets/*.css`, uncompressed) | `64.87 KB` | `65.24 KB` | `100 KB` | PASS |
| Prerendered Routes | `32` | `32` | `32` | PASS |
| Valid JSON-LD Blocks | `32` | `32` | `32` | PASS |
| FAQ `<details>` in `/faq` | `34` | `34` | `>= 34` | PASS |
| Quality Gate Errors / Warnings | `0 / 0` | `0 / 0` | `0` | PASS |

---

## 3. Lighthouse Scores (Baseline vs Post-Fix)

| Metric | Baseline (`ef86b2a`, Mobile, Verified JSON) | Post-Fix Preview (Mobile & Desktop) | Target |
| --- | :---: | :---: | :---: |
| Performance | `69` | Pending Owner Re-Run | `90+` (M) / `95+` (D) |
| Accessibility | `89` | Pending Owner Re-Run | `95+` |
| Best Practices | `92` | Pending Owner Re-Run | `95+` |
| SEO (Preview `noindex`) | `69` (expected on Preview) | Pending Owner Re-Run (`95+` on prod) | `95+` (indexable prod) |
| FCP | `1.2 s` (`1153.8 ms`) | Pending Owner Re-Run | `<= 1.8 s` |
| LCP | `4.2 s` (`4175.7 ms`) | Pending Owner Re-Run | `<= 2.5 s` |
| TBT | `645 ms` | Pending Owner Re-Run | `<= 200 ms` |
| CLS | `0` | Pending Owner Re-Run | `<= 0.1` |
| Total Transfer | `2,675 KiB` (`2,738,800 B`) | Pending Owner Re-Run | Lower via image/favicon savings |

### Recommended Verification Protocol (Owner)
1. Wait for Vercel Preview to finish building the new `flortek-preview-sanitized` commit.
2. Run **3 Mobile** and **3 Desktop** Lighthouse audits in Chrome Incognito DevTools (record median).
3. Verify zero console errors on `/`, `/products`, `/sizes`, `/faq`, and `/contact`, and confirm `gtag.js` loads after page load without blocking LCP.
