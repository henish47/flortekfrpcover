# FLORTEK — Lighthouse Root Cause Report

**Baseline Evidence:** Attached Lighthouse 13.6.0 JSON report (`flortekfrpcover-hjlls5vzd-henish.vercel.app-20270102T133041.json`)
**Capture Timestamp:** `2027-01-02T08:00:41.754Z`
**Preview URL:** `https://flortekfrpcover-hjlls5vzd-henish.vercel.app/`
**Baseline Branch / Commit:** `flortek-preview-sanitized` @ `ef86b2a`

---

## 1. Verified Baseline Scores (Mobile)

| Category | Score | Key Cause |
| --- | :---: | --- |
| Performance | **69** | LCP `4.18 s`, TBT `645 ms`, total transfer `2,738,800 B` (`2,675 KiB`) |
| Accessibility | **89** | Contrast failures, 3 heading-order jumps, 2 small footer `tel:` targets, 1 aria-label mismatch |
| Best Practices | **92** | One transient `net::ERR_CONNECTION_RESET` on oversized PNG (`FRP-24x24-2.5T-FW.png`); Vercel Preview toolbar flagged by `CSP-Report-Only` |
| SEO | **69** | Preview intentionally sends `X-Robots-Tag: noindex` (`is-crawlable` failure preserved by design) |

### Core Baseline Metrics

- **FCP:** `1153.835 ms` (`1.2 s`)
- **LCP:** `4175.702 ms` (`4.2 s`) — `elementRenderDelay: 570.05 ms`
- **TBT:** `645 ms` (`640 ms` display)
- **CLS:** `0`
- **Speed Index:** `2921.776 ms` (`2.9 s`)
- **Time to Interactive:** `5095.484 ms` (`5.1 s`)
- **Total Transfer Weight:** `2,738,800 bytes` (`2,675 KiB`)
- **Main-Thread Work:** `3259.076 ms` (`3.3 s`)

---

## 2. Root Causes Identified

### A. Oversized / Unsized Images & Favicon
- Hero thumbnails (`6 × 40×40 px` display) and hero slide image loaded full-resolution originals (fixed in `4543585`).
- Six below-the-fold category gallery cards (`Home.jsx`) still loaded full `1024–1200 px` PNG/JPG files (`1,707.6 KB` total) without `srcSet`/`sizes` or `width`/`height`.
- `/images/square/FRP-24x24-2.5T-FW.png` (`403.5 KB`) triggered a `net::ERR_CONNECTION_RESET` console error.
- `/flortek_logo_2.webp` (`2688×864`, `62.8 KB`) was served for `124×40` (header) and `149×48` (footer) slots.
- `/Favicon icon.png` (`800×800`, `56.5 KB`) was far larger than required for a browser favicon.

### B. LCP Element Render Delay (`4175.7 ms`)
- Lighthouse identified the **hero description `<p>`** (not the hero product image) as the LCP element.
- Root cause: the left hero column was wrapped in `<motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>`, hiding critical hero text in prerendered HTML until React hydration and Framer Motion completed.

### C. JavaScript Execution & TBT (`645 ms`)
- `googletagmanager.com/gtag/js?id=G-W2YPL6KZQB` loaded immediately via `<script async>` in `<head>`, producing two main-thread long tasks (`188 ms` + `134 ms`) and ~`73.4 KB` unused JS during initial load.
- `vendor-motion` hero entrance animation triggered forced style/layout recalculations.

### D. Accessibility (`89`)
- **Color contrast:** `#1B8036` text on `bg-[#1B8036]/10` (`4.18:1`), `#737373` spec labels on `#F8F9FA` (`4.49:1`, fixed in `4543585`), `text-white/90` on `#1B8036` (`4.37:1`), white text on `#25D366` WhatsApp button (`1.98:1`), and `opacity-70` footer legal text on `#FFC700` (`3.59:1`).
- **Heading hierarchy:** `<h3>` hero card title (fixed in `4543585`), `<h4>` under `<h2>` in `Home.jsx` (`ZERO THEFT VALUE`, `SEAWORTHY PALLETIZING`, and export cards).
- **Touch targets:** Footer `tel:` links were ~`16 px` tall with minimal gap.
- **Accessible name mismatch:** Mobile sticky `Get Quote` button used `aria-label="Get a Quote"`.

### E. Bing Webmaster Tools Metadata (Live Site Audit)
- Live homepage (`https://www.flortekfrpcover.com/`) served a **88–90 char `<title>`** (`FRP Manhole Cover Manufacturer in Rajkot, Gujarat & India | FLORTEK INDUSTRIES PVT. LTD.`) and a **230–232 char `<meta name="description">`** containing outdated legal text (`FLORTEK INDUSTRIES PVT. LTD.`) and unverified certification phrasing.
- Audit across all 32 canonical routes found **16 titles > 60 chars** and **7 descriptions > 160 chars**.

### F. Caching & CSP
- Versioned/derivative thumbnails under `/images/thumbs/` shared the shorter 7-day `/images/` cache policy.
- `https://vercel.live/_next-live/feedback/feedback.js` triggered a `CSP-Report-Only` note strictly on Vercel Preview; production CSP was intentionally NOT weakened.
