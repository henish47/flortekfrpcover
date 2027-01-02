# FLORTEK — Master Production Release Checklist (All 7 Phases)

## 1. Local Git Checkpoints (All Verified & Intact)
- [x] `main` / `origin/main` baseline: `5c9f207`
- [x] Phase 1 GEO (`geo-phase-1`): `dcd1bcd`
- [x] Phase 2 AEO (`aeo-phase-2`): `e8f671b`
- [x] Phase 3 SEO (`seo-phase-3`): `335d261`
- [x] Phase 4 Local SEO (`local-seo-phase-4`): `dbcc4af`
- [x] Phase 5 Technical SEO (`technical-seo-phase-5`): `673500d`
- [x] Phase 6 Off-Page SEO (`offpage-seo-phase-6`): `41deccb`
- [x] Phase 7 CRO (`cro-phase-7`): local checkpoint ready

## 2. Critical Owner Confirmations Before / At Release
- [ ] **Legal Entity & Leadership:** Confirm `PVT. LTD.` vs `Partnership Firm` (GST `24AAHFF1407D1Z3`), director/partner names, founding year (`2017`), and opening hours (`Thu–Tue` vs `Mon–Sat`).
- [ ] **Secondary Domain:** Confirm ownership & redirect strategy for **`flortekindustries.com`** vs **`flortekfrpcover.com`**.
- [ ] **Instagram Handle:** Confirm official handle (**`@flortekfrpcover`** vs **`@flortek_frp_manhole_cover`**).
- [ ] **Assets & Proofs:** Upload **38** missing original product photos and valid **ISO 9001:2015 / EN 124** test report PDFs.
- [ ] **Security & Performance Decisions:** Decide on `src/utils/security.js` anti-debug loop (`setInterval(300)`), `brochure.pdf` (`8.5 MB`) compression, and run `npm audit` on a connected machine.
- [ ] **Policies & Legal Pages:** Confirm warranty/MOQ/dealer/export policies and approve real `/privacy-policy` & `/terms-of-service` pages.

## 3. Production Deployment Procedure (Requires Owner Approval)
1. `git checkout main`
2. `git merge --ff-only cro-phase-7`
3. `npm run build && npm run quality-gate`
4. `git push origin main` (triggers Vercel production deploy)

## 4. Rollback Procedure
- Revert in Vercel Dashboard (**Deployments → Promote previous `5c9f207` deployment**) OR `git revert` / reset on `main` if needed.

## 5. Post-Deployment Verification
- [ ] Verify live HTTP headers (`Cache-Control`, `Strict-Transport-Security`, `Content-Security-Policy-Report-Only`)
- [ ] Click **Verify** in **Bing Webmaster Tools** (`msvalidate.01`) & submit `sitemap.xml` in **GSC + Bing**
- [ ] Configure **Web3Forms** dashboard domain allowlisting
- [ ] Verify **Google Business Profile**, **Bing Places**, and **IndiaMART** NAP consistency
- [ ] Run **PageSpeed Insights / Lighthouse** (Mobile & Desktop) + interactive browser check (`320px–1920px`)
- [ ] Confirm **GA4 DebugView** events (`generate_lead`, `whatsapp_click`, `phone_click`, `quote_click`) contain zero PII
- [ ] Begin owner-approved Phase 6 directory/PR/social outreach & live AI citation tracking
