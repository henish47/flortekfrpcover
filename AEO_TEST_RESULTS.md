# FLORTEK — AEO Test & Verification Results (Phase 2)

**Date:** 2026-12-30  
**Branch:** `aeo-phase-2`  
**Build:** `npm run build` (`vite build && node scripts/prerender.mjs`) — **PASS** (exit `0`, built in `9.99s`, **32/32 routes prerendered**)

## 1. Automated Verification Summary

| Check | Result |
|---|---|
| `totalRoutesAudited` | **32 / 32** |
| `routeFailuresCount` | **0** |
| `dupTitles` | `[]` |
| `dupDescs` | `[]` |
| `brokenInternalLinks` | `[]` |
| `imagesMissingAltCount` | **0** |
| `savaliyaInSchemaCount` | **0** (Phase 1 GEO protection preserved) |
| `fakeRatingInSchemaCount` | **0** |
| `totalProductEntries` / `uniqueIds` | **88 / 88** |
| `dist/faq/index.html` `<details>` count | **34** (all answers present in raw static HTML) |
| `dist/faq/index.html` answer text in raw HTML | **`True`** |
| `dist/faq/index.html` `FAQPage` JSON-LD | **`True`** |
| `dist/sizes/index.html` `#smart-product-selector` | **`True`** |
| `dist/sizes/index.html` `#how-to-measure` | **`True`** |
| `dist/sizes/index.html` schematic disclaimer | **`True`** |

## 2. Not Verified in Local Sandbox (Honest Gaps)
- Interactive Chrome desktop/mobile click regression & Lighthouse audits (blocked in local sandbox; run on Vercel Preview URL).
- Live AI platform answer/citation testing across ChatGPT, Gemini, Claude, Perplexity, Bing Copilot, and Google Search (marked `Not Tested` in `AEO_QUESTION_BANK.csv`).
- Web3Forms dashboard domain allowlisting (requires owner account login).
