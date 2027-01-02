# FLORTEK — Accessibility Audit Report (Phase 5)

**Standard Reference:** WCAG 2.2 AA  
**Disclaimer:** Automated checks alone do not confirm full WCAG 2.2 AA conformance.

## Verified Improvements & Existing Strengths
- Added `@media (prefers-reduced-motion: reduce)` in `src/index.css` (disables smooth scroll & animations for motion-sensitive users).
- All 34 FAQs on `/faq` use native semantic `<details>` / `<summary>` accordions (keyboard & screen-reader friendly, zero JS required).
- Automated quality gate verified **0 `<img>` tags missing `alt` attributes** across all 32 prerendered routes.
- Contact page Google Maps `<iframe>` includes accessible `title`, and phone/email links use clickable `tel:` / `mailto:`.
- Hidden `botcheck` honeypot checkboxes include `tabIndex={-1}` and `aria-hidden="true"` so keyboard and screen-reader users never encounter them.
- `NotFound.jsx` provides clear `<h1>`, readable error copy, and accessible navigation links.

## Remaining Items (Manual Testing / Owner Decision)
- `src/utils/security.js` & `index.html` block `contextmenu`, `F12`, `Ctrl+Shift+I/J/C`, `Ctrl+U`, `Ctrl+S` — may interfere with assistive tools or power users; left unchanged pending owner decision.
- Manual keyboard focus-trap testing (InquiryModal, LeadGenPopup, mobile nav) and screen-reader testing (NVDA/VoiceOver) remain pending on live/preview browser.
