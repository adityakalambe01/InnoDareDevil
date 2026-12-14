# Deployment & Operations Guide

Target topology: Vercel-hosted Next.js App Router application and MongoDB Atlas.

## 1. Environment & Secrets Setup
1. Create separate `development`, `preview`, and `production` environments in Vercel and MongoDB Atlas with least-privilege database users and restricted network access.
2. Configure all required environment variables from [Environment variables](ENVIRONMENT_VARIABLES.md) in Vercel (including `APP_URL=https://...`, `MONGODB_URI`, `INQUIRY_WEBHOOK_URL` or `RESEND_API_KEY` + `INQUIRY_NOTIFY_EMAIL`). Never commit secrets.

## 2. Database Indexes & Schema Evolution
- **Index Provisioning**: Run `npm run db:indexes` (`scripts/ensure-indexes.ts`) against each target database before traffic cutover.
- **Schema Evolution**:
  - All Mongoose models use `strict: "throw"`. Add new optional fields with safe defaults before deploying code that writes them, and keep readers backward-compatible with older documents.
  - Never drop or rename indexed fields in-place without a two-step backfill + index rebuild.
- **Opt-In Seeding**: Use `ALLOW_DEMO_SEED=1 SEED_LIVE_PRODUCTS=1 npm run db:seed` only in controlled non-production or initial staging setups. Bootstrap the initial Super Admin once via `npm run auth:bootstrap`.

## 3. Backup & Restore
- Enable MongoDB Atlas automated continuous backups / daily snapshots with point-in-time recovery.
- **Restore Rehearsal (Quarterly)**:
  1. Restore the latest snapshot to an isolated staging cluster.
  2. Run `npm run db:indexes` and `npm run test:auth:live` against the restored cluster.
  3. Verify `AdminUser`, `Service`, `Product`, `PortfolioProject`, `BlogPost`, and `ProjectInquiry` counts match expected baselines.

## 4. Logging, Monitoring & Alerts
- Monitor Vercel Runtime Logs and Function error rates (`4xx`/`5xx`).
- Configure **ServerHeartbeat** (`https://server-heartbeat.innodaredevil.com/`) HTTP(S) probes on `/` and `/api/auth/session` plus SSL expiry alerts.
- Monitor `RESEND_API_KEY` / `INQUIRY_WEBHOOK_URL` delivery logs so inquiry notifications are never silently dropped.

## 5. Release & Rollback Procedure
- **Release Gate**: Run `npm run typecheck`, `npm run lint`, `npm run test:auth`, `npm run test:all`, and `npm run build` (with HTTPS `APP_URL`).
- **Rollback**:
  1. In Vercel Deployments, promote the previous known-good production deployment (**Instant Rollback**).
  2. Because schema changes are additive/backward-compatible, application rollback requires no destructive database revert.
  3. If a bad data migration occurred, restore from the pre-release Atlas snapshot.

See [Production checklist](PRODUCTION_CHECKLIST.md).
