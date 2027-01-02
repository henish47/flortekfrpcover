# FLORTEK — Lighthouse & Metadata Fix Report

**Branch:** `flortek-preview-sanitized` (ONLY approved preview branch)
**Prior Commits on Branch:** `ef86b2a` (baseline), `4543585` (hero thumbs + LCP hero WebP + header logo dims)
**Status:** Fixes applied, built, and verified by `npm run quality-gate`. Live preview Lighthouse re-run pending owner deployment check.

---

## 1. Fixes Implemented

### A. Responsive WebP Assets & Favicon
- Generated derivative WebP assets inside `public/images/thumbs/` (keeping all high-resolution original photographs intact in `public/images/` for product zoom/viewing):
  - **Logo:** `flortek-logo-320.webp` (`320×103`, `3.4 KB`) & `flortek-logo-640.webp` (`640×206`, `6.6 KB`) from `flortek_logo_2.webp` (`62.8 KB`).
  - **Favicon:** `public/favicon-64.png` (`64×64`, `1.5 KB`) from `public/Favicon icon.png` (`56.5 KB`). Added `favicon-64\\.png$` to `vercel.json` rewrite exclusions so Vercel serves it directly.
  - **6 Category Gallery Cards (`Home.jsx`):** `240w` and `480w` WebP derivatives wired with `srcSet`, `sizes="(max-width: 640px) 45vw, 280px"`, `width={240}`, `height={240}`, `loading="lazy"`, and `decoding="async"`.
  - **Hero Slides 1–5 (`Home.jsx`):** `640w` WebP derivatives (`hero-c250-25t.webp`, `hero-b125-12.5t.webp`, `hero-gully-5t.webp`, `hero-square-2.5t.webp`, `hero-recessed-2.5t.webp`).

### B. LCP & Render Delay Elimination (`Home.jsx`, `index.html`)
- Removed `<motion.div initial={{ opacity: 0, y: 25 }}>` wrapper on the hero left column in `Home.jsx` so the `<h1>`, LCP `<p>`, badges, and CTAs render immediately at `opacity: 1` inside prerendered HTML.
- Updated `index.html` preload to responsive logo (`imagesrcset` + `imagesizes`) alongside `/images/thumbs/hero-d400-40t.webp` (`fetchpriority="high"`).
- Verified `dist/index.html` has zero `opacity: 0` / `translateY(25px)` in the hero section.

### C. Deferred Analytics Without Losing Events (`index.html`)
- Deferred injecting `https://www.googletagmanager.com/gtag/js?id=G-W2YPL6KZQB` until `window.load` + `requestIdleCallback` (fallback `setTimeout(..., 2500)`).
- Kept `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);}` inline immediately so early calls and conversion events are queued safely without blocking FCP/LCP/TBT.

### D. Accessibility Fixes (`Home.jsx`, `FRPComparisonMatrix.jsx`, `Footer.jsx`, `FloatingAction.jsx`)
- Upgraded low-contrast green badge/text colors (`#1B8036` on tinted green/gray backgrounds) to `#135E28`.
- Changed `text-white/90` on `#1B8036` CTA banners (`Home.jsx` and `FRPComparisonMatrix.jsx`) to `text-white`.
- Updated WhatsApp buttons (`FloatingAction.jsx`, desktop + mobile sticky bar) from `#25D366` to `#0E7A3D` (`hover:bg-[#0B6331]`) for WCAG AA contrast.
- Removed `opacity-70` from `Privacy Policy` and `Terms of Service` in `Footer.jsx` (`text-[#0B1B3D]`).
- Fixed heading hierarchy (`<h4>` → `<h3>`) in `Home.jsx` for feature cards, export highlights, and shipping features.
- Increased footer `tel:` link touch targets (`inline-flex items-center min-h-[28px] py-1`, `gap-1`).
- Matched mobile sticky `Get Quote` button `aria-label="Get Quote"` to visible text.

### E. Caching & Security Preservation (`vercel.json`)
- Added `/images/thumbs/(.*)` cache header: `public, max-age=2592000, stale-while-revalidate=604800` (30 days).
- Kept `/images/(.*)` at 7 days (`max-age=604800`).
- Preserved `Content-Security-Policy-Report-Only` without `'unsafe-eval'` and without adding `vercel.live`.
- Preserved Vercel Preview `X-Robots-Tag: noindex`.

### F. Bing Webmaster Tools Metadata & Entity Cleanup
- Updated all 32 canonical routes in `src/utils/seoData.js` and aligned `index.html`, `SEO.jsx`, `Home.jsx`, and `Footer.jsx`.
- Homepage metadata set exactly as requested:
  - Title (`49` chars): `FRP Manhole Cover Manufacturer in India | FLORTEK`
  - Description (`151` chars): `FLORTEK manufactures FRP manhole covers, heavy-duty covers, recessed covers and gully covers in India. Explore sizes, load ratings and request a quote.`
- Removed outdated `FLORTEK INDUSTRIES PVT. LTD.` display text from homepage, `SEO.jsx`, `Header.jsx`, and `Footer.jsx`; preserved owner-confirmed legal spelling `FLORK INDUTRIES PRIVATE LIMITED` where legal entity appears.
- Softened unverified `BS EN 124 Certified` / `ISO 9001:2015 certified` claims in metadata/homepage copy to factual load-class wording pending official lab/certificate verification.
