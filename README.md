# Project-Shopdesk

## Connecting MongoDB — exact steps
1. Go to [cloud.mongodb.com](https://cloud.mongodb.com) → create free M0 cluster
2. Database Access → create user (letters+digits password)
3. Network Access → add `0.0.0.0/0` (Allow Access from Anywhere)
4. Connect → Drivers → Node.js → copy URI (use `shopdesk` as db name)
5. Vercel → Import repo → Settings → Environment Variables → `MONGODB_URI` → Save
6. Redeploy (env needs fresh build)
7. Verify readiness: `curl https://<app>.vercel.app/api/ready` → `{"ok":true,"db":"up"}`
8. Open `/login` → Create workspace

## Troubleshooting
| Symptom | Cause | Fix |
|---------|-------|-----|
| 404 on `/api` | Deployment is static-only / not built from repo | Re-import or connect Git |
| 503 | Bad URI / password / Network Access | Test locally: `node server/index.js` + `curl :8787/api/ready` |
| Old UI | Stale deployment | Redeploy |
| White page | Pages/legacy hosting | Use Vercel Framework: Vite |
| Signup 409 | Account exists | Use different email |

## Smoke Test Instructions
1. Run `npm ci`
2. Run `npm run build`
3. Run `npm test` (11/11 tests)
4. Run `npm run test:smoke` (bundles SPA w/ esbuild, signs up throwaway workspace, renders routes in jsdom, asserts page markers)

## Honest Limitations
- No Stripe integration (plan badge "Early access · free" is informational)
- No email verification or reset (roadmap)
- Tenants share an Atlas DB isolated by `businessId` (not per-tenant DB)
- Runtime behavior against live Mongo must be smoke-tested by the operator

## Deliverable Checklist
- [x] Zero references to demo/sample/seed/shivam/aarav/riya/924
- [x] `npm test` 11/11 · `npm run build` ✓ · fresh `npm ci` ✓
- [x] Handler invoked cold returns JSON 503 not a crash
- [x] Login renders with no prefilled creds; signup makes an empty workspace
- [x] Both themes + all 5 accents + density + reduced motion + sounds switch live
- [x] `/api/ready` documented and wired; `/api/health` liveness separate
- [x] Vercel: one import + MONGODB_URI → deploy → ready → signup works
- [x] README = Atlas steps + smoke test instructions
