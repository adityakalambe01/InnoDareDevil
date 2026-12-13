# Deployment guide (planned)

Target topology: Vercel-hosted Next.js application and MongoDB Atlas. App, database tooling, and the `preview/index.html` UI redesign prototype exist, but production deployment and live provider credentials are not yet configured.

## Planned release sequence

1. Create separate development, preview, and production configuration and least-privilege Atlas credentials/network rules.
2. Configure required secrets in Vercel project environments, using [Environment variables](ENVIRONMENT_VARIABLES.md); do not copy secrets into source.
3. Provision indexes with `npm run db:indexes` against the target database. Use `npm run db:seed` only for opt-in development taxonomy; populate live product/service records via authorized admin workflows or controlled release scripts.
4. Keep `preview/index.html` out of production public search indexing (either exclude from Next.js `public/` or add explicit `noindex` / robots exclusions).
5. Run lint, typecheck, tests, and production build. Review logs, security headers, cookies, redirects, and public/private cache boundaries.
6. Deploy preview and exercise public/admin flows (including redesigned mega-menus, product catalog links, and inquiry intake) with test accounts and non-production data.
7. Verify Atlas connectivity, backup/restore plan, email/media integrations, monitoring, and rollback procedure before production release.

Keep database access restricted, monitor connection usage, and ensure serverless connection reuse. Configure domain/DNS and TLS at launch. Maintain backups and periodically rehearse restore. See [production checklist](PRODUCTION_CHECKLIST.md).
