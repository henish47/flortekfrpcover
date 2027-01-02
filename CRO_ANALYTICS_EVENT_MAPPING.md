# FLORTEK — GA4 Analytics Event Mapping (Phase 7)

**Helper:** `src/utils/analytics.js` (reuses existing `window.gtag` from `index.html`; **no new measurement ID invented**)  
**Privacy Rule:** Strict allowlist (`source`, `product_name`, `product_size`, `load_class`, `category`, `file_name`, `enquiry_type`). **Zero PII** (no names, emails, phones, or message text).

| Event Name | Trigger | Current Code Status |
|---|---|---|
| `generate_lead` | Confirmed Web3Forms `response.ok && data.success` ONLY | **Wired** (`InquiryModal.jsx`, `Contact.jsx`) |
| `quote_form_error` | Failed submission / network error | **Wired** (`InquiryModal.jsx`, `Contact.jsx`) |
| `whatsapp_click` | WhatsApp CTA click (intent signal only) | **Wired** (`FloatingAction.jsx` desktop + mobile bar) |
| `phone_click` | `tel:` button click | **Wired** (`FloatingAction.jsx` desktop + mobile bar) |
| `email_click` | `mailto:` floating button click | **Wired** (`FloatingAction.jsx` desktop) |
| `quote_click` | Mobile sticky bar Get Quote click | **Wired** (`FloatingAction.jsx` mobile bar) |
| `file_download` / `product_search` / `filter_used` | Optional future expansion | Ready via `trackEvent()` |
