# FLORTEK — Brand Mention & Domain Consistency Audit (Phase 6)

**Date:** 2027-01-02

## Critical Brand Consistency Findings Discovered
1. **Secondary / Split Domain Found:** Search results surfaced **`flortekindustries.com`** alongside **`flortekfrpcover.com`**!
   - **Risk:** Splits brand mentions, backlinks, and AI search entity signals across two domains.
   - **Owner Action:** Confirm whether `flortekindustries.com` is an official older/companion domain. If owned by FLORTEK, decide which domain is canonical and apply 301 redirects or clear cross-domain differentiation.
2. **Instagram Handle Discrepancy:**
   - User brief states: **`@flortekfrpcover`**
   - Current website `src/data/businessInfo.js`, `SEO.jsx` `sameAs`, and `Footer.jsx` link to: **`https://www.instagram.com/flortek_frp_manhole_cover`**
   - **Risk:** Broken social signals and NAP/entity inconsistency.
   - **Owner Action:** Confirm which Instagram handle is the active official account before updating `businessInfo.js`, `SEO.jsx`, and `Footer.jsx`.
3. **Legal Entity & Name Consistency (Carried from Phases 1–4):**
   - `About.jsx` / `businessInfo.js` currently display `FLORTEK INDUSTRIES PVT. LTD.`, while GST `24AAHFF1407D1Z3` has `F` as its 4th character (typically Partnership Firm). Confirm before submitting directory profiles or PR bios.
4. **IndiaMART Listing:** Surfaced in Google search results — owner to confirm exact URL and align NAP/website link to `https://www.flortekfrpcover.com/`.
5. **Unlinked Mentions & Broken Links:** Full web-scale monitoring requires owner setup of free Google Alerts (`"FLORTEK" FRP`, `"flortekfrpcover.com"`, `"Flortek Industries" Rajkot`) and GSC Links export.
