# FLORTEK — Local Structured Data Report (Phase 4)

- **Preserved Unified `@graph` (`src/components/common/SEO.jsx`):** `WebSite`, `["Organization","Manufacturer"]`, `LocalBusiness`, `WebPage`, `BreadcrumbList` (+ `ContactPage` on `/contact`, `CollectionPage`/`ItemList` on `/products`, `FAQPage` on `/faq`, `TechArticle` on new guides).
- **Verified `LocalBusiness` Properties:** `name`, `image`, `url`, `telephone` (both numbers), `email`, `hasMap`, `address` (`PostalAddress`), `geo` (`GeoCoordinates`), `openingHoursSpecification` (Thu–Tue 09:00–18:00, Closed Wed).
- **Protection Checks Passed:**
  - Zero duplicate `LocalBusiness` blocks.
  - Zero fake `aggregateRating` or `reviewCount`.
  - Unverified `Savaliya` director names remain **removed** (`0/32` routes).
  - Visible `Contact.jsx` hours now match `LocalBusiness.openingHoursSpecification` exactly.
- **Pending Owner Check:** Confirm whether `priceRange: "$$"` and `displayLegalName` (`PVT. LTD.` vs `Partnership Firm`) should remain or be updated after GST/MCA review.
