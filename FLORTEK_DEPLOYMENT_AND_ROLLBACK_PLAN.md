# FLORTEK — Deployment & Rollback Plan (Sanitized Preview + Future Production)

## Preview Deployment (Authorized)
- **Push ONLY the sanitized orphan branch** (`flortek-preview-sanitized`) to `origin` so legacy commit `916264a` (containing the Basic Price List PDF) is NOT pushed from the preview branch.
- **DO NOT** merge or push `main`.
- **DO NOT** promote preview to production without separate explicit owner approval.

## Production Deployment (Requires Separate Approval Later)
1. Confirm incorporation certificate spelling, GST number, operating days, and `flortekindustries.com` redirect plan.
2. Verify Vercel Preview visually across `320px–1920px`, run Lighthouse & `npm audit`, confirm Web3Forms domain allowlisting.
3. Promote approved release via Vercel or clean merge into `main`.

## Rollback Procedure
- Vercel Dashboard → **Deployments → Promote previous `5c9f207` production deployment**.
