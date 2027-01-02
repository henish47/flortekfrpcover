# FLORTEK — Final Preview Verification & 32-Route Metadata Audit

**Branch:** `flortek-preview-sanitized` (sanitized orphan branch — zero confidential price list PDF blobs)
**Build / Quality Gate:** PASSED (`32/32` prerendered routes, `32/32` valid JSON-LD, `34` FAQ `<details>`, JS `942.21 KB`, CSS `65.24 KB`, `0` warnings, `0` errors)
**Production Deployment Status:** **NOT DEPLOYED** (awaiting explicit owner approval)

---

## 1. Live Site vs Preview Metadata Verification

### Live Production Homepage (Observed `2027-01-02`)
- **Title (`88` chars — flagged by Bing):** `FRP Manhole Cover Manufacturer in Rajkot, Gujarat & India | FLORTEK INDUSTRIES PVT. LTD.`
- **Description (`230` chars — flagged by Bing):** `FLORTEK INDUSTRIES PVT. LTD. is a leading manufacturer of BS EN 124 certified FRP, GRP & BMC manhole covers, drain covers, and gully gratings in Rajkot, Gujarat, India (A15–D400, up to 40T). Anti-theft, rust-proof, factory direct.`
- **Bing verification tag (`msvalidate.01`):** `D404EB8CE6CA3353D05155A5120F5BBA` — **LIVE & exact match** (`HTTP 200`).
- **Google verification tag (`google-site-verification`):** `cRcZtuXMQkFJtnthhGy2wTfWCXk9ZyN2B2WPckmHZ6E` — **LIVE & preserved**.

### Updated Preview Branch Homepage (`dist/index.html`)
- **Title (`49` chars):** `FRP Manhole Cover Manufacturer in India | FLORTEK`
- **Description (`151` chars):** `FLORTEK manufactures FRP manhole covers, heavy-duty covers, recessed covers and gully covers in India. Explore sizes, load ratings and request a quote.`
- Exact match verified across `index.html`, `src/utils/seoData.js`, `src/pages/Home.jsx`, `<title>`, `<meta name="description">`, `og:title`, `og:description`, `twitter:title`, and `twitter:description`.

---

## 2. Complete 32-Route Metadata Audit (After Fix)

All 32 canonical routes passed automated consistency checks (`0` mismatches, `0` duplicates, **titles `41–51` chars**, **descriptions `144–158` chars**).

| Route | Title Len | Desc Len | Updated Title |
| --- | :---: | :---: | --- |
| `/` | 49 | 151 | `FRP Manhole Cover Manufacturer in India \| FLORTEK` |
| `/about` | 46 | 155 | `About FLORTEK \| FRP Cover Manufacturer, Rajkot` |
| `/products` | 49 | 154 | `FRP Manhole Cover Catalogue: 88 Designs \| FLORTEK` |
| `/sizes` | 45 | 158 | `FRP Manhole Cover Sizes & PDF Chart \| FLORTEK` |
| `/installation` | 46 | 154 | `FRP Manhole Cover Installation Guide \| FLORTEK` |
| `/applications` | 47 | 153 | `FRP Manhole Cover Applications & Uses \| FLORTEK` |
| `/reviews` | 46 | 149 | `Client Reviews & Feedback \| FLORTEK FRP Covers` |
| `/contact` | 41 | 148 | `Contact FLORTEK \| Request FRP Cover Quote` |
| `/sitemap` | 49 | 146 | `HTML Sitemap: FRP Covers & Guides Index \| FLORTEK` |
| `/faq` | 43 | 147 | `FRP Manhole Cover FAQ: 34 Answers \| FLORTEK` |
| `/frp-manhole-covers` | 47 | 145 | `FRP Manhole Covers Manufacturer India \| FLORTEK` |
| `/frp-drain-covers` | 43 | 151 | `FRP Drain Covers & Gully Gratings \| FLORTEK` |
| `/frp-cable-trench-covers` | 47 | 153 | `FRP Cable Trench Covers & Duct Grates \| FLORTEK` |
| `/heavy-duty-frp-covers` | 44 | 152 | `Heavy Duty FRP Covers: D400 & C250 \| FLORTEK` |
| `/frp-cover-exporter` | 42 | 146 | `FRP Manhole Cover Exporter India \| FLORTEK` |
| `/frp-cover-manufacturer-india` | 41 | 147 | `FRP Cover Manufacturer in India \| FLORTEK` |
| `/frp-cover-manufacturer-gujarat` | 43 | 150 | `FRP Cover Manufacturer in Gujarat \| FLORTEK` |
| `/industrial-frp-covers` | 42 | 149 | `Industrial FRP Covers & Gratings \| FLORTEK` |
| `/municipal-frp-covers` | 44 | 146 | `Municipal FRP Manhole Covers India \| FLORTEK` |
| `/frp-vs-cast-iron-covers` | 41 | 146 | `FRP vs Cast Iron Manhole Covers \| FLORTEK` |
| `/blog` | 45 | 149 | `FRP Cover Knowledge Centre & Guides \| FLORTEK` |
| `/blog/top-10-frp-manhole-cover-manufacturers-india` | 49 | 150 | `Top 10 FRP Cover Manufacturers in India \| FLORTEK` |
| `/blog/best-frp-manhole-covers-industrial-applications` | 44 | 147 | `Best FRP Covers for Industrial Use \| FLORTEK` |
| `/blog/frp-vs-cast-iron-manhole-covers-comparison` | 51 | 149 | `FRP vs Cast Iron Covers: Comparison Guide \| FLORTEK` |
| `/blog/how-to-choose-right-frp-manhole-cover` | 44 | 147 | `How to Choose an FRP Manhole Cover \| FLORTEK` |
| `/blog/benefits-frp-covers-municipal-projects` | 43 | 144 | `FRP Covers for Municipal Projects \| FLORTEK` |
| `/blog/frp-cover-price-guide-india` | 45 | 149 | `FRP Manhole Cover Price Guide India \| FLORTEK` |
| `/blog/heavy-duty-frp-covers-features-applications` | 48 | 144 | `Heavy-Duty FRP Covers: Features & Uses \| FLORTEK` |
| `/blog/why-frp-covers-replacing-cast-iron` | 51 | 145 | `Why FRP Covers Replace Cast Iron in India \| FLORTEK` |
| `/blog/b125-vs-c250-vs-d400-load-classes` | 43 | 148 | `B125 vs C250 vs D400 Load Classes \| FLORTEK` |
| `/blog/frp-manhole-cover-size-selection-guide` | 48 | 152 | `FRP Manhole Cover Size Guide (mm & in) \| FLORTEK` |
| `/blog/frp-vs-rcc-manhole-covers` | 44 | 151 | `FRP vs RCC Manhole Covers Compared \| FLORTEK` |

---

## 3. Automated Checks on Built `dist/` Output

- `VERIFIED ROUTES: 32 | ISSUES: 0`
- `FAVICON (/favicon-64.png)`: **PASS** (also excluded in `vercel.json` rewrite regex)
- `DEFERRED gtag.js (requestIdleCallback)`: **PASS** (`dataLayer` + `gtag()` stub preserved inline)
- `LOGO srcset (flortek-logo-320.webp / 640.webp)`: **PASS**
- `GALLERY srcset (240w / 480w WebP)`: **PASS**
- `HERO left column opacity:0`: **PASS** (removed; renders immediately)
- `MSVALIDATE & GSC meta tags`: **PASS**
- `Old legal name (FLORTEK INDUSTRIES PVT. LTD.) in Home HTML`: **CLEAN**
- `Quality Gate`: **PASS** (`0` warnings, `0` errors)

---

## 4. Remaining Owner Actions / Release Blockers

1. **Re-run Lighthouse** (3 mobile + 3 desktop runs) on the updated Vercel Preview URL after deployment completes.
2. **Confirm `FLORK INDUTRIES PRIVATE LIMITED` spelling**, GST number, and CIN against official incorporation documents.
3. **Confirm operating days / weekly holiday**, Privacy Policy, and Terms of Service copy.
4. **Verify Web3Forms domain allowlist** inside the Web3Forms dashboard.
5. **Confirm production release approval** before promoting to `main` / `https://www.flortekfrpcover.com/` (remember Bing Webmaster Tools will see the updated shorter title/description only after production deployment).
6. **Verify secondary domain (`flortekindustries.com`) strategy** separately — no DNS/redirects were modified.
