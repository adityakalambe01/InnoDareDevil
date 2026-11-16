# System architecture

## Context and high-level design

Use one Next.js App Router application for public pages, server-side rendering, admin UI, Route Handlers, and selected Server Actions. Keep domain rules and validation in feature modules, persistence in Mongoose models/repositories, and cross-cutting database/auth/storage/SEO utilities in `src/lib`. MongoDB is the only primary persistent store. Public reads expose published content only; admin access is authenticated and permission-checked on the server.

```text
Browser ── public pages / admin UI ── Next.js server
                                      ├─ domain services + Zod validation
                                      ├─ auth/session + authorization
                                      ├─ Mongoose models ── MongoDB Atlas
                                      └─ configured providers: media / email / monitoring
```

## Proposed layout

`src/app/(website)/...` for public routes; `src/app/admin/...` for admin; `src/app/api/...` for versioned-by-convention Route Handlers; `src/components/{ui,layout,sections,forms,shared}`; `src/features/{auth,services,products,portfolio,blog,inquiries,...}`; `src/lib/{mongodb,auth,validations,storage,seo,utils}`; `src/models`, `src/types`, `src/config`; `scripts/` for safe seed tooling; `docs/` and `public/` for documentation/assets.

## Request/data flow

Parse input with Zod at server boundaries, authenticate and authorize before protected reads/writes, run domain rules, use Mongoose against MongoDB, and return minimal typed responses. Public queries filter to published and currently publishable records. Private inquiries, applications, user records, and notes never appear in public responses. Uploads use an authorized server-issued provider flow and persist metadata, not raw untrusted files in the app server.

## Rendering, caching, and failures

Prefer server rendering for content and metadata. Apply caching/revalidation only to public published content and invalidate on relevant admin mutations. Avoid caching private/user-scoped responses. Define consistent error boundaries and user-safe responses with server-side diagnostic logging; do not leak secrets or stack traces.

## Deployment/topology

Vercel app + MongoDB Atlas, with explicit development/preview/production environment configuration. Email, media, and monitoring are external optional adapters. Configure CORS/CSRF protections to actual deployment origins and use TLS. Backups and least-privilege DB credentials are operational requirements.

## Risks

Serverless connection churn, MongoDB index rollout, cache invalidation, upload abuse, role escalation, unsafe rich content, spam, and lack of real content/provider credentials. Mitigations are specified in [security](SECURITY_GUIDELINES.md), [deployment](DEPLOYMENT_GUIDE.md), and [phases](DEVELOPMENT_PHASES.md).
