# FLORTEK — Image Performance Report (Phase 5)

**Tool:** `sharp` via `npm run optimize-images` (`scripts/optimizeImages.js`, max `1200×1200`, `fit: inside`, `withoutEnlargement: true`, quality `85`).  
**Asset Integrity:** Original filenames, colors, embossing, and product photos preserved. Zero AI-generated replacements.

## Before vs After (`public/images/`)

| Metric | Before | After | Savings |
|---|---|---|---|
| Total Size | `38.82 MB` | **`22.08 MB`** | **`-16.74 MB (-43%)`** |
| Images Processed | `84` scanned | `58` optimized | — |

## Top Individual Savings
| File | Before | After | Saved |
|---|---|---|---|
| `600X600 B125 Gray.png` | `3.97 MB` | `455.6 KB` | `-3,613 KB (-89%)` |
| `600X600 C250 Gray.png` | `3.79 MB` | `406.3 KB` | `-3,477 KB (-90%)` |
| `RECESS COVER_300X300_2.5T_GRAY.jpg` | `1.75 MB` | `159.5 KB` | `-1,629 KB (-91%)` |
| `31X42_2.5T_Gray.png` | `1.81 MB` | `349.9 KB` | `-1,500 KB (-81%)` |
| `750 X 750_D400 (2).png` | `1.68 MB` | `310.7 KB` | `-1,408 KB (-82%)` |
| `FRP-Round-28-5T-White.jpg` | `1.22 MB` | `259.6 KB` | `-987 KB (-79%)` |
| `600 X 600 B125 White.png` | `0.83 MB` | `457.9 KB` | `-388 KB (-46%)` |

## Remaining Opportunities (Flagged)
- **38 / 88** product designs still awaiting original photographs (`50` have photos).
- `public/brochure.pdf` is `8.5 MB` — owner-approved PDF compression recommended.
- `public/flortek_logo_2.webp` is `2688×864` (`63 KB`) — resize derivative only with owner approval preserving original logo proportions.
- Optional future WebP/AVIF conversion of large remaining PNGs (`400–750 KB`) can further cut bytes.
