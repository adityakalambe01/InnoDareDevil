# Development phases and acceptance criteria

Priority definitions: **Critical** blocks secure/core delivery; **High** required for a usable release; **Medium** improves capability/quality; **Low** optional polish. Dependencies are explicit below.

| Phase | Priority | Work and dependency | Acceptance criteria |
|---|---|---|---|
| 0 Repository analysis | Critical | Inventory baseline; prerequisite | Existing files/framework/conflicts and preservation concerns documented accurately. |
| 1 Documentation and architecture | Critical | Requirements, data/API/auth design, roadmap, product & reference audit | Required docs exist, reference benchmarks & 4 live products documented accurately, decisions/open inputs/risks tracked in `TODO.md`. |
| 2 Project initialization | Critical | After Phase 1 | Strict App Router app, Tailwind, lint, env validation, aliases, root/loading/error/not-found/metadata work; clean lint/type/build. |
| 3 Database architecture | Critical | Phase 2 | Cached Mongoose connection; required models, validation/indexes/relations; pagination/error helpers and safe dev seed; DB integration verified. |
| 4 Authentication and authorization | Critical | Phase 3 | Secure login/logout/session, password hashing, rate/CSRF controls, role permissions server-enforced and tested against pages/APIs. |
| 5 Design system, preview & UI foundation | High | Phase 2; auth shell independent | Original Bold Architectural Grid prototype (`preview/index.html`) approved; monochrome + Electric Indigo + Emerald tokens, mega drawers, and UI primitives implemented with keyboard/WCAG AA/reduced-motion review. |
| 6 Public website (redesign migration) | High | Phases 3, 5 | Public routes (`/` + subpages) match approved redesign (services first, live products as proof of craft highlighting `IndiChat for Organization`), backed by published MongoDB records; responsive/a11y/metadata verified. |
| 7 Services management | High | Phases 3, 4, 5 | Authorized service/category CRUD, publishing/order/icon/features/technologies/media/SEO; homepage `01 // Engineering Services` grid and `/services` read published MongoDB records. |
| 8 Products/SaaS catalog | High | Phases 3, 4, 5 | CRUD and public search/filter/detail; InnoDareDevil's 4 real products (`IndiChat for Organization` featured, `IndiChat`, `ServerHeartbeat`, `GitSQL`) populated with accurate live-vs-roadmap status. |
| 9 Portfolio/case studies | High | Phases 3, 4, 5 | CRUD, categories, search/filter/details/related powering `06 // Architecture Showcase` and `/portfolio`; sample blueprints labeled and client disclosure controlled. |
| 10 Blog/CMS | High | Phases 3, 4, 5 | Draft/schedule/publish, safe content, taxonomy, author, search/pagination/SEO; publication timing enforced. |
| 11 Contact/inquiries | Critical | Phases 3, 4, 5 | Validated/rate-limited intake persists from both `/` `#inquiry` and `/contact`; private admin workflows/status/notes/search; notification adapter configurable. |
| 12 Admin dashboard | High | Phases 4–11 | Responsive permissioned dashboard sections connect to persistence; CRUD states, filters, pagination, and errors function. |
| 13 SEO/performance/accessibility | High | Phases 5–12 | Dynamic metadata, sitemap/robots/schema (`Organization`, `SoftwareApplication`, `FAQPage`), image/asset optimization; accessibility and Core Web Vitals measured. |
| 14 Testing/security/QA | Critical | Phases 2–13 (incremental) | Unit/integration/E2E/security checks run (including mega drawers, blueprint tabs, IndiChat Org module tabs, stack filter, FAQ accordion, forms, RBAC); critical/high issues fixed. |
| 15 Deployment/production readiness | Critical | Phases 2–14 | Atlas/Vercel config and docs complete; production build and preview flows verified; backup, secrets, logging, rollback checklist reviewed. |

Cross-phase risks include unconfirmed legal/office/testimonial inputs, provider credentials, serverless DB connection limits, cache invalidation, rich-content XSS, upload abuse, spam, contrast regressions across light/dark architectural seams, and permission bugs. Keep decisions and implementation deviations current in `DECISIONS.md` and `TODO.md`.
