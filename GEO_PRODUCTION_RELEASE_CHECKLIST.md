# FLORTEK — Production Release Checklist & Post-Deployment Guide (`geo-phase-1`)

**Date:** 2026-12-30  
**Branch:** `geo-phase-1` (local uncommitted changes; **not** merged, pushed, or deployed)  
**Internal GEO Readiness Score:** **`80 / 100`** (unchanged — not artificially increased; internal assessment only, not an official AI ranking score)  
**Scope:** Phase 1 — GEO only (Phase 2 — AEO has **not** been started)

---

## 1. Release Readiness Verdict

- **Phase 1 GEO Technical Development:** **COMPLETE** (clean checkpoint on `geo-phase-1`)
- **Production Release Approval:** **PENDING OWNER APPROVAL**
- **Phase 2 — AEO:** **NOT STARTED**
- **Internal GEO Readiness Score:** **`80 / 100`** (preserved — not artificially increased)

### Remaining Blockers & Owner Decisions
| Priority | Item | Status | Action Required |
|---|---|---|---|
| **BLOCKER #1 (Legal/Entity)** | `src/pages/About.jsx` lists `"Business Name": "FLORTEK INDUSTRIES PVT. LTD."`, `"Legal Status": "Partnership Firm"`, `"CEO / Director": "Naresh Patel"`, and `"GST No": "24AAHFF1407D1Z3"` (4th char `F` typically denotes a Firm/Partnership, not a Pvt. Ltd. company `C`). `WebPage.creator` (`Naresh Savaliya`, `Nikunj Savaliya`) was already removed from `SEO.jsx`. | **Pending Owner Confirmation** | Confirm exact legal entity name, legal status, director/partner names, and `foundingDate: "2017"` from GST/incorporation docs before final production sign-off. |
| **HIGH (Web3Forms Anti-Spam)** | All 5 enquiry forms submit via public client-side Web3Forms `access_key` (`448d2ed5-cd76-47be-b441-3b9e6279a06c`). No `botcheck` honeypot or CAPTCHA widget is currently rendered in code. | **Pending Owner Dashboard Check** | Enable domain allowlisting and spam filtering inside the Web3Forms dashboard (requires owner login). Optionally add a `botcheck` honeypot field in a follow-up PR. |
| **HIGH (Browser/Lighthouse)** | Desktop/mobile visual regression, interactive click tests (`InquiryModal`, WhatsApp, filters, carousels), and Lighthouse Performance/Accessibility/SEO scores. | **Pending External/Preview Run** | `lighthouse` CLI is not installed globally and headless Chrome screenshot output was blocked inside the local sandbox. Run directly in Chrome DevTools against the Vercel Preview URL before promoting to production. |
| **MEDIUM (38 Product Photos)** | `88` total product designs (`50` with photos, `38` with `imageUrl: null`). | **Pending Photos** | Non-blocking; cards render cleanly with specs and `Get Quote`. Upload original photos when available. |
| **MEDIUM (Certificates)** | BS EN 124 / ISO 9001:2015 PDFs and batch static load-test reports are not hosted in `public/`. | **Pending Upload** | Non-blocking technically, but strongly recommended for B2B trust and AI citation credibility. |

---

## 2. Security Audit Summary (Passed Locally)
- **No `api/` directory or private backend routes** exist in this repository (`Test-Path api` → `False`).
- **No `.env*` files** exist or are tracked in Git.
- **No private API keys, tokens, or secrets** were found in `src/`.
- The only `access_key` found is the **public client-side Web3Forms form key** (`448d2ed5-cd76-47be-b441-3b9e6279a06c`) used across 5 enquiry forms. Recommend confirming **domain allowlisting** inside the Web3Forms dashboard.
- `public/robots.txt` explicitly includes `Disallow: /api/` and `Disallow: /*.json$` in **every** crawler group (RFC 9309 compliant). Reminder: `robots.txt` is a crawler directive, **not** access control — any future private API must enforce server-side authentication.
- Existing AI training permissions (`GPTBot`, `ClaudeBot`, `Google-Extended`: `Allow: /`) and `vercel.json` security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) remain intact.

---

## 3. Pre-Release Checklist (Local Changes on `geo-phase-1`)
- [x] `Products.jsx` schema updated from misused `ProductGroup` → valid `CollectionPage` → `ItemList` → `ListItem` (5 categories, 88 designs, zero hardcoded prices/stock).
- [x] `SEO.jsx` conflicting `WebPage.creator` (`Naresh Savaliya`, `Nikunj Savaliya`) removed across all 32 routes.
- [x] `robots.txt` explicit `Disallow: /api/` and `Disallow: /*.json$` added to all 15 User-agent groups.
- [x] `sitemap.xml` `<lastmod>` dates synced to genuine `git log -1` dates per route.
- [x] All 32 prerendered routes pass canonical, `og:url`, title, description, JSON-LD, single `<h1>`, broken-link, and image `alt` checks.
- [x] All 88 product entries, original branding, logo, product photos, redesigned `/sizes` & `/products` pages, and enquiry flows preserved.
- [ ] Owner confirms legal entity / director names / `foundingDate: "2017"` against official registration documents.
- [ ] Review complete `git diff` and explicitly approve commit/merge/push.

---

## 4. Deployment Instructions (Run ONLY After Owner Approval)

```powershell
# 1. Verify branch and review final diff
git checkout geo-phase-1
git status
git diff --stat

# 2. Commit audited fixes on geo-phase-1
git add public/robots.txt public/sitemap.xml src/components/common/SEO.jsx src/pages/Products.jsx GEO_FINAL_VERIFICATION_REPORT.md GEO_PRODUCTION_RELEASE_CHECKLIST.md
git commit -m "fix(geo): enforce RFC9309 robots disallows, use CollectionPage schema, remove unverified creator, sync sitemap dates"

# 3. Merge into main & push ONLY after explicit owner approval
git checkout main
git merge --ff-only geo-phase-1
git push origin main
```

---

## 5. Post-Deployment Verification Steps

### A. Live HTTP, Header & Browser Regression Checks
1. Open the live Vercel URL in Chrome DevTools (desktop & mobile viewports):
   - Test `/`, `/products` (search, category pills, shape/load filters, carousel arrows, lightbox, `Get Quote` prefill), `/sizes` (category cards, shape tabs, SVG diagram, 4-page PDF download), `/contact`, and all 3 new `/blog/*` guides.
2. Run **Lighthouse** in Chrome DevTools (Mobile & Desktop) on `/`, `/products`, and `/sizes` for Performance, Accessibility, Best Practices, and SEO.
3. Confirm live HTTP status codes & headers:
   - `https://www.flortekfrpcover.com/robots.txt` → `200`, `text/plain`
   - `https://www.flortekfrpcover.com/llms.txt` → `200`, `text/plain`
   - `https://www.flortekfrpcover.com/sitemap.xml` → `200`, `application/xml`
   - `https://www.flortekfrpcover.com/pdfs/flortek-complete-size-chart.pdf` → `200`, `application/pdf`
   - A nonexistent asset (e.g., `/images/does-not-exist.png`) → `404` (not `200 text/html`).

### B. Google Search Console (GSC)
1. Confirm `https://www.flortekfrpcover.com/` is verified.
2. Submit `https://www.flortekfrpcover.com/sitemap.xml` and confirm **32** discovered URLs.
3. Use **URL Inspection** on `/`, `/products`, `/sizes`, and the 3 new `/blog/*` guides; request indexing for new URLs.
4. Run **Google Rich Results Test** on `/`, `/products`, and `/blog/b125-vs-c250-vs-d400-load-classes`.

### C. Bing Webmaster Tools
1. Confirm `<meta name="msvalidate.01" content="D404EB8CE6CA3353D05155A5120F5BBA" />` is live on `https://www.flortekfrpcover.com/` and click **Verify**.
2. Submit `https://www.flortekfrpcover.com/sitemap.xml`.
3. Optionally configure a free **IndexNow** key file in `public/` for future content updates.
4. Monitor Bing's **AI Performance / Copilot** reports over 30/60/90 days.

### D. Live Crawler Access & AI Citation Tracking
1. Inspect Vercel/CDN access logs after deploy to confirm legitimate bots (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot`) receive HTTP `200` on public pages and PDFs.
2. Run the fresh-session baseline pass across the 55 queries in [GEO_QUERY_TRACKER.csv](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/GEO_QUERY_TRACKER.csv) following [GEO_90_DAY_MONITORING_PLAN.md](file:///e:/flortek%20final%20website/flortek%20final%20website/flortekfrpcover/GEO_90_DAY_MONITORING_PLAN.md).
3. Track AI referral traffic in GA4 (`chatgpt.com`, `perplexity.ai`, `claude.ai`, `copilot.microsoft.com`, `gemini.google.com`) separately from direct/organic traffic.
