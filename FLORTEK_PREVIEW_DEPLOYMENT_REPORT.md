# FLORTEK — Sanitized Vercel Preview Deployment Report

**Date:** 2027-01-02  
**Original Release Branch (Preserved Locally):** `flortek-production-release`  
**Sanitized Preview Branch:** `flortek-preview-sanitized` *(orphan single-commit branch — zero confidential price list PDF in reachable Git history)*

## Why a Sanitized Preview Branch Was Mandatory
Git history scan revealed:
```text
commit 916264a406a44025deced7539090158cc08a37c1 (2026-06-17)
  public/FLORTEK PL WEF 01.05.2026 - BASIC PRICE LIST.pdf | Bin 0 -> 428956 bytes
```
Because commit `916264a` is in the ancestry of `main` and `flortek-production-release`, pushing `flortek-production-release` directly would have re-uploaded that confidential PDF inside Git history.  
Per Section 5 requirements, we:
1. Deleted `public/FLORTEK PL WEF 01.05.2026 - BASIC PRICE LIST.pdf` from the working tree & `flortek-production-release`.
2. Created an **orphan branch `flortek-preview-sanitized`** with zero ancestor commits from `916264a`.
3. Verified `git log --all --stat` scoped to `flortek-preview-sanitized` contains **zero price list PDF blobs**.
4. Preserved all original local checkpoints (`dcd1bcd` → `e8f671b` → `335d261` → `dbcc4af` → `673500d` → `41deccb` → `2ab7768`).
5. Attempted safe push of **`flortek-preview-sanitized`** only to `origin` (never touching `main`!).

*(Preview URL status and push result will be reported in the final reply.)*
