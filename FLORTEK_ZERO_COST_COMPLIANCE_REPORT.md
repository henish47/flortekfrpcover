# FLORTEK — Zero-Cost (₹0) Release Compliance Report

**Approved Preview Branch / Commit:** `flortek-preview-sanitized` @ `9fc481c` (plus draft legal docs)
**Production Baseline:** `origin/main` @ `5c9f207` (**untouched & operational**)
**Additional Budget Spent:** **₹0** (no upgrades, no subscriptions, no DNS or hosting changes)
**Production Deployment Status:** **HELD — AWAITING OWNER DECISION**

---

## 1. Vercel Hobby Plan Commercial Compliance Finding (₹0 Check)

Based on Vercel's official Hobby Plan terms (`https://vercel.com/docs/plans/hobby` / Vercel Terms of Service):
- **Vercel Hobby (free tier) permits ONLY personal, non-commercial use.**
- Commercial business websites (marketing a manufacturing business, collecting B2B sales enquiries) are **not permitted** under Hobby terms, and Vercel reserves the right to pause or disable violating projects/accounts.
- **Compliance Conclusion:** A strictly **compliant ₹0 production release is NOT possible on Vercel Hobby**.
- **Action Taken:** Zero billing changes, zero plan upgrades, zero hosting/DNS changes, and existing production site kept operational as instructed.
- *(For future owner reference only — no changes made: **Cloudflare Pages** permits commercial static websites on its free tier if you later decide to move hosting at ₹0.)*

---

## 2. Free Web3Forms Anti-Spam Verification (₹0)

Verified **all 5** Web3Forms enquiry forms already include hidden `botcheck` honeypot fields + client-side checks (`tabIndex={-1}`, `autoComplete="off"`):
1. `src/components/common/InquiryModal.jsx`
2. `src/components/common/LeadGenPopup.jsx`
3. `src/components/common/SEOInquiryForm.jsx`
4. `src/pages/Contact.jsx`
5. `src/pages/seo/FRPCoverExporter.jsx`

**Free Dashboard Checks (Owner, ₹0):**
- Log into Web3Forms dashboard → confirm `www.flortekfrpcover.com` is restricted under **Allowed Domains** (if available on your free key) and confirm recipient email.
- Built-in server-side spam filtering is active automatically on the free plan. Free **hCaptcha** can be added later only if spam becomes noticeable.

---

## 3. Legal Policy Drafts Prepared (₹0, Not Published Live)

- `FLORTEK_PRIVACY_POLICY_DRAFT.md` — tailored to FLORTEK's actual data flows (Web3Forms, GA4 `G-W2YPL6KZQB`, Vercel Analytics/Speed Insights, WhatsApp/phone links, zero payments/accounts).
- `FLORTEK_TERMS_OF_SERVICE_DRAFT.md` — tailored to FLORTEK's B2B informational/RFQ website (no binding prices, engineering verification disclaimer, IP protection, Rajkot jurisdiction placeholder).
- **Still pending owner verification:** Exact incorporation spelling (`FLORK INDUTRIES PRIVATE LIMITED`), GST number (previous `24AAHFF1407D1Z3` conflicts with Private Limited status), CIN, and operating days.

---

## 4. Confidential PDF Status

- **`flortek-preview-sanitized` (`9fc481c`):** **Clean** — zero price-list PDF blobs in `public/`, `dist/`, or reachable Git history.
- **`origin/main` (`5c9f207`):** Still contains historical blob `ab6dc8a64f153be82993591749225c661996e7fc` (`public/FLORTEK PL WEF 01.05.2026 - BASIC PRICE LIST.pdf`). Do **not** rewrite remote history without explicit owner authorization.

---

## 5. Preserved Integrations & Work

- All 7 optimization phases (`GEO`, `AEO`, `SEO`, `Local SEO`, `Technical SEO`, `Off-Page SEO`, `CRO`)
- All `88` product designs, `34` centralized FAQs, `32` canonical routes
- Original FLORTEK branding & product photographs
- Lighthouse fixes (Desktop `97/100/96/100`, Mobile `73 median / 100 / 96 / 100`, transfer `-85.2%`)
- Bing metadata fixes & `/frp-cover-manufacturer-india` upgrade
- Dormant production-only IndexNow integration (`e7b65e24492247849435ad7ad1903849.txt`)
- Google Search Console & Bing Webmaster Tools verification meta tags
- Existing `https://www.flortekfrpcover.com/` domain, DNS, and Vercel config

---

## 6. Owner Options (Next Step)

1. **Option A — Stay on Current Vercel Setup (Non-Compliant on Hobby):** Reply confirming you accept Hobby commercial-use risk and want `9fc481c` promoted to `main` (₹0).
2. **Option B — Upgrade to Vercel Pro:** Commercial-compliant on existing Vercel setup (paid — outside your current ₹0 budget).
3. **Option C — Move Static Hosting Later to Cloudflare Pages (₹0 Commercial-Permitted):** Keeps your purchased domain, GitHub repo, and all 32 prerendered routes at ₹0 with commercial use permitted — requires separate owner approval for DNS/hosting change.
