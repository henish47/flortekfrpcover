# FLORTEK — Post-Deployment Verification Checklist

- [ ] Confirm `https://www.flortekfrpcover.com/` serves HTTP `200` and canonical redirects work (HTTPS, WWW).
- [ ] Verify live headers: `Cache-Control`, `Strict-Transport-Security`, `Content-Security-Policy-Report-Only`, `X-Content-Type-Options`, `X-Frame-Options`.
- [ ] Verify all 32 key routes, `/brochure.pdf`, `/pdfs/flortek-complete-size-chart.pdf`, and unknown URL 404 behavior (`NotFound.jsx` + `noindex, nofollow`).
- [ ] Test enquiry form (authorized submission), WhatsApp link, phone link, and mobile sticky bar.
- [ ] **Bing Webmaster Tools:** Click **Verify** (`msvalidate.01` tag already live) & submit `https://www.flortekfrpcover.com/sitemap.xml`.
- [ ] **Google Search Console:** Submit `sitemap.xml`, inspect priority URLs (`/`, `/products`, `/sizes`, `/faq`, `/contact`), export baseline Links CSV.
- [ ] **Web3Forms Dashboard:** Enable domain allowlisting.
- [ ] **GA4 DebugView:** Verify `generate_lead`, `quote_form_error`, `whatsapp_click`, `phone_click`, `quote_click` contain zero PII.
- [ ] **GBP & Bing Places:** Claim/verify & align NAP, hours, pin, and website link.
- [ ] **Live AI Visibility Test:** Run fresh-session checks in ChatGPT, Gemini, Claude, Perplexity, and Copilot for key non-branded queries.
