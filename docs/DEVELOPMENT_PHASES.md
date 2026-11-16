# Development phases and acceptance criteria

Priority definitions: **Critical** blocks secure/core delivery; **High** required for a usable release; **Medium** improves capability/quality; **Low** optional polish. Dependencies are explicit below.

| Phase | Priority | Work and dependency | Acceptance criteria |
|---|---|---|---|
| 0 Repository analysis | Critical | Inventory baseline; prerequisite | Existing files/framework/conflicts and preservation concerns documented accurately. |
| 1 Documentation and architecture | Critical | Requirements, data/API/auth design, roadmap | Required docs exist, decisions/open inputs/risks documented, TODO tracks phases. |
| 2 Project initialization | Critical | After Phase 1 | Strict App Router app, Tailwind, lint, env validation, aliases, root/loading/error/not-found/metadata work; clean lint/type/build. |
| 3 Database architecture | Critical | Phase 2 | Cached Mongoose connection; required models, validation/indexes/relations; pagination/error helpers and safe dev seed; DB integration verified. |
| 4 Authentication and authorization | Critical | Phase 3 | Secure login/logout/session, password hashing, rate/CSRF controls as applicable, role permissions server-enforced and tested against pages/APIs. |
| 5 Design system/UI foundation | High | Phase 2; auth shell can follow | Responsive accessible tokens/components and interaction states; keyboard/reduced-motion review. |
| 6 Public website | High | Phases 3,5 | All requested public routes render DB-backed published content; no invented claims; responsive/a11y/metadata verified. |
| 7 Services management | High | Phases 3,4,5 | Authorized service/category CRUD, publishing/order/media/SEO; public routes read published MongoDB records. |
| 8 Products/SaaS catalog | High | Phases 3,4,5 | CRUD and public search/filter/detail; lifecycle status shown correctly; demo concepts never presented as launched. |
| 9 Portfolio/case studies | High | Phases 3,4,5 | CRUD, categories, search/filter/details/related; sample work labeled and client disclosure controlled. |
| 10 Blog/CMS | High | Phases 3,4,5 | Draft/schedule/publish, safe content, taxonomy, author, search/pagination/SEO; publication timing enforced. |
| 11 Contact/inquiries | Critical | Phases 3,4,5 | Validated/rate-limited intake persists; private admin workflows/status/notes/search; notification adapter configurable. |
| 12 Admin dashboard | High | Phases 4-11 | Responsive permissioned dashboard sections connect to persistence; CRUD states, filters, pagination, and errors function. |
| 13 SEO/performance/accessibility | High | Phases 5-12 | Dynamic metadata, sitemap/robots/schema, image/rendering optimization; accessibility and performance measured and issues recorded. |
| 14 Testing/security/QA | Critical | Phases 2-13 (incremental) | Unit/integration/E2E/security checks run; critical/high issues fixed or explicitly block release. |
| 15 Deployment/production readiness | Critical | Phases 2-14 | Atlas/Vercel config and docs complete; production build and preview flows verified; backup, secrets, logging, rollback checklist reviewed. |

Cross-phase risks include unavailable real content/branding, provider credentials, data privacy/legal copy, serverless DB connection limits, cache invalidation, rich-content XSS, upload abuse, spam, and permission bugs. Keep decisions and implementation deviations current in DECISIONS.md and TODO.md.
