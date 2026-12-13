# System architecture

## Context and high-level design

Use one Next.js App Router application for public pages, server-side rendering, admin UI, Route Handlers, and selected Server Actions. Keep domain rules and validation in feature modules, persistence in Mongoose models/repositories, and cross-cutting database/auth/storage/SEO utilities in `src/lib`. MongoDB is the only primary persistent store. Public reads expose published content only; admin access is authenticated and permission-checked on the server.

Alongside the Next.js codebase, `preview/index.html` provides a self-contained **Bold Architectural Grid** UI redesign blueprint (`Engineering Services First, Live Products as Proof of Craft`) so visual hierarchy, architectural seams, and flagship product highlighting can be approved before migrating `src/app/(website)/*` and `src/components/*`.

```text
preview/index.html (standalone Bold Architectural Grid prototype)
        │
        ▼ (Next.js UI migration)
Browser ── public pages / admin UI ── Next.js server
                                      ├─ domain services + Zod validation
                                      ├─ auth/session + authorization
                                      ├─ Mongoose models ── MongoDB Atlas
                                      └─ configured providers: media / email / monitoring
```

## Current and target layout

- `preview/index.html`: Standalone interactive UI redesign prototype (sticky architectural header + mega drawers, asymmetric split hero with `Client Services` / `Live Proof` console, services-first 3×2 grid, 12-cell operating domains table, obsidian 4-phase delivery matrix, highlighted **IndiChat for Organization** spotlight + **IndiChat** / **ServerHeartbeat** / **GitSQL**, filterable stack matrix, 4-tab architecture showcase, obsidian project scoping form, sticky FAQ, and footer).
- `src/app/(website)/...`: Public routes (`/`, `/about`, `/services`, `/products`, `/portfolio`, `/blog`, `/industries`, `/careers`, `/faq`, `/contact`, and planned `/privacy`, `/terms`).
- `src/app/admin/...`: Protected admin login, dashboard, and inquiry/CMS management.
- `src/app/api/...`: Route Handlers (`/api/auth/*`, `/api/inquiries/project`, `/api/admin/*`).
- `src/components/{ui,layout,sections,admin}`: Reusable primitives, sticky architectural header/mega drawers, grid section modules, and admin controls.
- `src/features/{public-content,inquiries,...}`: Server queries and form/API feature logic.
- `src/lib/{mongodb,auth,database,errors,env,pagination,query,slug}`, `src/models`, `scripts/`, `docs/`, `public/`.

## Request/data flow

Parse input with Zod at server boundaries, authenticate and authorize before protected reads/writes, run domain rules, use Mongoose against MongoDB, and return minimal typed responses. Public queries filter to published and currently publishable records. Private inquiries, applications, user records, and notes never appear in public responses. External product links (`https://www.indichat.info/organization`, `https://www.indichat.info/`, `https://server-heartbeat.innodaredevil.com/`, `https://git-sql.innodaredevil.com/`) are validated HTTPS URLs rendered with `rel="noopener noreferrer"`.

## Rendering, caching, and failures

Prefer server rendering for content and metadata. Apply caching/revalidation only to public published content and invalidate on relevant admin mutations. Avoid caching private/user-scoped responses. Define consistent error boundaries and user-safe responses with server-side diagnostic logging; do not leak secrets or stack traces.

## Deployment/topology

Vercel app + MongoDB Atlas, with explicit development/preview/production environment configuration. Email, media, and monitoring are external optional adapters. Configure origin/CSRF protections to actual deployment origins and use TLS. Backups and least-privilege DB credentials are operational requirements.

## Risks

Serverless connection churn, MongoDB index rollout, cache invalidation, upload abuse, role escalation, unsafe rich content, spam, contrast regressions across light/dark architectural seams, and unconfirmed company legal/contact inputs. Mitigations are specified in [security](SECURITY_GUIDELINES.md), [deployment](DEPLOYMENT_GUIDE.md), and [phases](DEVELOPMENT_PHASES.md).
