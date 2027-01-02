# FLORTEK — Consolidated Owner Confirmation Checklist

Please confirm each item below before merging `flortek-production-release` into `main` and deploying to production:

| # | Item | Current Website Value / Finding | Owner Confirmation |
|---|---|---|---|
| 1 | Registered Legal Company Name & Entity | `FLORTEK INDUSTRIES PVT. LTD.` vs GST `24AAHFF1407D1Z3` (4th char `F` = Firm/Partnership) | `[ ] Confirm` |
| 2 | Partner / Director Names | `About.jsx` lists `Naresh Patel` (`Savaliya` names removed from `SEO.jsx`) | `[ ] Confirm` |
| 3 | Establishment / Founding Year | `2017` | `[ ] Confirm` |
| 4 | Official Business Address | `Radhe Industrial Zone, Survey No.99/1-2, Plot No.4/37, Veraval Shapar, Rajkot - 360024, Gujarat, India` | `[ ] Confirm` |
| 5 | Business Opening Hours | `Thu–Tue, 09:00 AM – 06:00 PM IST (Closed Wednesday)` (vs legacy `Mon–Sat`) | `[ ] Confirm` |
| 6 | Official Phone / WhatsApp | Primary `+91 80008 88620` / Secondary `+91 97240 35200` | `[ ] Confirm` |
| 7 | Official Business Email | `flortekindustries@gmail.com` | `[ ] Confirm` |
| 8 | **Official Instagram Handle** | Brief: **`@flortekfrpcover`** vs Website: **`@flortek_frp_manhole_cover`** | `[ ] Confirm` |
| 9 | **Secondary Domain Ownership** | **`flortekindustries.com`** surfaced alongside **`flortekfrpcover.com`** | `[ ] Confirm` |
| 10 | **Public Basic Price List PDF** | `public/FLORTEK PL WEF 01.05.2026 - BASIC PRICE LIST.pdf` (`418.9 KB`) is publicly downloadable | `[ ] Keep Public / Remove` |
| 11 | Warranty / MOQ / Dealer / Export Policies | No unverified promises published | `[ ] Confirm` |
| 12 | Missing Original Assets | `38` product photos + ISO 9001:2015 / EN 124 lab test report PDFs | `[ ] Provide / Later` |
| 13 | Anti-Debug Loop (`src/utils/security.js`) | `setInterval(300)` `new Function('debugger')` (impacts CSP `'unsafe-eval'` & DevTools/Lighthouse) | `[ ] Keep / Remove` |
| 14 | `brochure.pdf` Size (`8.5 MB`) | Original preserved | `[ ] Compress / Keep` |
| 15 | Legal Pages (`/privacy-policy`, `/terms-of-service`) | Dead `#` links replaced with plain labels | `[ ] Approve Creating` |
