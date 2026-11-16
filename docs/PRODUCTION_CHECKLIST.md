# Production checklist

This checklist is a planned release gate; all entries are currently unchecked.

- [ ] Production build, lint, strict typecheck, unit/integration/E2E tests pass and results are recorded.
- [ ] Critical/high security findings fixed; privileged endpoints and private data access reviewed.
- [ ] Atlas production database, least-privilege credentials, network access, and indexes verified.
- [ ] Vercel production/preview env vars configured; no secrets committed or client-exposed.
- [ ] Secure cookies, origin/CSRF controls, headers, rate limits, upload limits, and logging verified.
- [ ] Approved public content, product lifecycle, portfolio permissions, legal/privacy text, and contact details verified.
- [ ] Sitemap/robots/metadata/canonical URLs, redirects, and unpublished-content exclusion verified.
- [ ] Email/media integrations and failure handling verified; provider quotas/alerts reviewed.
- [ ] Backups, restore rehearsal, monitoring, incident contacts, and rollback plan documented.
- [ ] Preview environment smoke-tested and launch owner signs off.
