# FLORTEK — Technical SEO & Performance Audit Report (Phase 5)

**Date:** 2027-01-02  
**Branch:** `technical-seo-phase-5` (branched from `local-seo-phase-4` @ `dbcc4af`)  
**Scope:** React + Vite + SSR prerendered HTML (`32` canonical routes, `88` products, `34` FAQs)  
**Internal Technical SEO Score:** `57 / 100` (baseline) → **`78 / 100`** (post-implementation; internal assessment only)

## Prioritized Baseline Issues Found

| Severity | Issue | Evidence | Status |
|---|---|---|---|
| **Critical** | Oversized product images inflating page payload | `public/images/` had `84` image files (`38.82 MB` total; `50` files > 250 KB; max `3.97 MB` PNG) | **Fixed** (`22.08 MB`, **-16.74 MB / -43%**) |
| **High** | Soft 404 on unknown routes | `src/App.jsx` used `<Route path="*" element={<P.Home />} />` | **Fixed** (`src/pages/NotFound.jsx` with `noindex, nofollow`) |
| **High** | Immutable caching on mutable PDFs & unhashed images | `vercel.json` set `max-age=31536000, immutable` on `.pdf` and `/images/*` | **Fixed** (tiered `Cache-Control` headers) |
| **High** | Missing `HSTS` & `CSP-Report-Only`; deprecated `X-XSS-Protection` | `vercel.json` lacked HSTS & CSP | **Fixed** (added HSTS + `Content-Security-Policy-Report-Only`, removed `X-XSS-Protection`) |
| **Medium** | No spam honeypot on Web3Forms enquiry forms | All 5 forms lacked `botcheck` honeypot | **Fixed** (added hidden `botcheck` checkbox & submit guard on all 5 forms) |
| **Medium** | Missing `prefers-reduced-motion: reduce` support | `src/index.css` had no reduced-motion media query | **Fixed** |
| **Medium** | No automated CI/build quality gate | No script validated routes, JSON-LD, FAQs, or budgets | **Fixed** (`scripts/quality-gate.mjs` / `npm run quality-gate`) |
| **Medium** | Anti-debug loop runs every 300ms | `src/utils/security.js` calls `new Function('debugger')` on `setInterval(300)` | **Flagged for owner decision** (intentional anti-inspect shield preserved; impacts CSP & DevTools/Lighthouse) |
| **Medium** | Large `brochure.pdf` download | `public/brochure.pdf` is `8,499.2 KB` (`8.5 MB`) | **Flagged** (original PDF preserved; compress with owner approval) |
| **Low** | Unused 3D dependencies in `package.json` | `three`, `@react-three/fiber`, `@react-three/drei` only imported by unused `Hero3D.jsx` (tree-shaken out of bundle) | **Flagged** (safe to remove in future cleanup) |
| **Low** | Oversized logo intrinsic dimensions | `public/flortek_logo_2.webp` is `2688×864` (`63 KB`) | **Preserved** (original logo untouched) |

## Preserved Previous Phase Scores (Internal Assessments)
- Phase 1 GEO (`geo-phase-1` @ `dcd1bcd`): **`80 / 100`**
- Phase 2 AEO (`aeo-phase-2` @ `e8f671b`): **`83 / 100`**
- Phase 3 SEO (`seo-phase-3` @ `335d261`): **`85 / 100`**
- Phase 4 Local SEO (`local-seo-phase-4` @ `dbcc4af`): **`71 / 100`**
