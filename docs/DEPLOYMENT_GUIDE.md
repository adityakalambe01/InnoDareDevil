# Deployment guide (planned)

Target topology: Vercel-hosted Next.js application and MongoDB Atlas. App and database tooling exist, but deployment has not been verified and production credentials/providers are not configured.

## Planned release sequence

1. Create separate development, preview, and production configuration and least-privilege Atlas credentials/network rules.
2. Configure required secrets in Vercel project environments, using [Environment variables](ENVIRONMENT_VARIABLES.md); do not copy secrets into source.
3. Provision indexes with `npm run db:indexes` against the target database. Use `npm run db:seed` only for opt-in development taxonomy; never seed production.
4. Run lint, typecheck, tests, and production build. Review logs, security headers, cookies, redirects, and public/private cache boundaries.
5. Deploy preview and exercise public/admin flows with test accounts and non-production data.
6. Verify Atlas connectivity, backup/restore plan, email/media integrations, monitoring, and rollback procedure before production release.

Keep database access restricted, monitor connection usage, and ensure serverless connection reuse. Configure domain/DNS and TLS at launch. Maintain backups and periodically rehearse restore. See [production checklist](PRODUCTION_CHECKLIST.md).
