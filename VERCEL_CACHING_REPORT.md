# FLORTEK — Vercel & CDN Caching Report (Phase 5)

**File Modified:** `vercel.json`

## Updated Cache-Control Strategy
| Path Pattern | Previous | Updated | Reason |
|---|---|---|---|
| `/assets/*` (content-hashed JS/CSS) | `public, max-age=31536000, immutable` | `public, max-age=31536000, immutable` | Safe: Vite hashes filenames |
| `/images/*` (unhashed) | `immutable` (1 yr) | `public, max-age=604800, stale-while-revalidate=86400` | Prevents stale product photos after updates |
| Static fonts/icons/images (unhashed) | `immutable` (1 yr) | `public, max-age=604800, stale-while-revalidate=86400` | Safe 7-day cache with SWR |
| `*.pdf` (mutable catalogues) | `immutable` (1 yr) | `public, max-age=86400, stale-while-revalidate=3600` | Allows updating size charts / brochures safely |
| `sitemap.xml`, `robots.txt`, `llms.txt` | default | `public, max-age=3600, must-revalidate` | Ensures crawlers receive fresh discovery files |

## Routing & SPA Fallback
- Preserved `cleanUrls: true`, `trailingSlash: false`, and asset-excluding rewrite rule.
- Combined with `src/pages/NotFound.jsx` (`noindex, nofollow`) to prevent Soft 404 indexing on unknown URLs.
- **Note:** Post-deploy live header verification on Vercel is pending deployment approval.
