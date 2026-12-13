# Master progress tracker

**Project progress:** Original **Bold Architectural Grid** multipage UI redesign preview (`preview/` — 8 linked HTML pages + shared `assets/`) following **Engineering Services First, Live Products as Proof of Craft** positioning—and highlighting **IndiChat for Organization**, **IndiChat**, **ServerHeartbeat**, and **GitSQL**—is built and documented on 2026-12-14. Phases 0–2 are complete; Phases 3–4 and 11 code paths await live MongoDB verification; Phase 5–6 Next.js UI migration follows preview approval.

## Phase 0: Repository Analysis
- [x] [Critical] Inspect workspace files, framework, dependencies, structure, and existing functionality. Acceptance: findings recorded in `EXISTING_CODEBASE_ANALYSIS.md`. Verified: empty workspace at initial inspection on 2026-11-17.
- [x] [High] Record preservation needs and conflicts. Acceptance: analysis documents none found and point-in-time boundary.

## Phase 1: Documentation and Architecture
- [x] [Critical] Create required planning documents and architecture. Acceptance: all documents listed in `docs/README.md` exist and describe the design.
- [x] [Critical] Define models, API contracts, auth, security, UI, SEO, testing, deployment, and environment plans.
- [x] [High] Establish phased roadmap, dependencies, priorities, acceptance criteria, and risks.
- [x] [High] Capture verified product portfolio details (`https://www.indichat.info/organization`, `http://indichat.info/`, `https://server-heartbeat.innodaredevil.com/`, `https://git-sql.innodaredevil.com/`) and reference benchmarks from `https://www.angularminds.com/`.
- [ ] [High] Obtain/confirm company contact details, office/social links, approved legal copy (Privacy Policy, Terms, Cookie notice), and authorized client testimonials/case studies before public launch.

## Phase 2: Project Initialization
- [x] [Critical] Initialize Next.js App Router, strict TypeScript, Tailwind, ESLint, aliases, and scripts. Verified with scaffold, package scripts, and generated configuration.
- [x] [Critical] Add central environment validation, reusable error handling, global loading/error/not-found and root metadata/layout. Verified with strict TypeScript and production build.
- [x] [High] Establish accessible responsive shell and verify lint/type/build (`npm run lint`, `npm run typecheck`, `npm run build` passed on 2026-11-17).
- [ ] [High] Expand route/component/feature structure to migrate the approved `preview/index.html` Bold Architectural Grid UI into modular Next.js App Router components.

## Phase 3: Database Architecture
- [x] [Critical] Add cached Mongoose connection and centralized DB errors.
- [x] [Critical] Implement all 21 requested domain models plus two auth infrastructure models (`AdminSession`, `LoginThrottle`) with validation, timestamps, relationships, lifecycle fields, and query indexes.
- [x] [High] Add slug, pagination/query helpers, opt-in development taxonomy seed, and non-destructive index provisioning command.
- [ ] [Critical] Verify connection caching, index creation, and seed idempotency against an isolated MongoDB instance (`npm run db:indexes` succeeded against local Docker MongoDB on 2026-11-17; caching and seed idempotency verification pending).
- [ ] [High] Add explicit opt-in or admin-backed product seed/fixtures for InnoDareDevil's 4 live product entries (`IndiChat for Organization` featured, `IndiChat`, `ServerHeartbeat`, `GitSQL`) with verified HTTPS `productUrl` fields.

## Phase 4: Authentication and Authorization
- [x] [Critical] Define Super Admin, Admin, Content Manager, and Editor permission templates and server-side authorization helper.
- [ ] [Critical] Integration-test admin login/logout, bcrypt password hashing, HTTP-only sessions, origin checks, validation, and persistent rate limits against live MongoDB.
- [ ] [Critical] Enforce role checks on every protected server operation and test bypass attempts across remaining admin APIs.
- [ ] [High] Run the one-time admin bootstrap against a controlled database and verify no default credentials; password reset remains intentionally disabled.

## Phase 5: Design System, Preview & UI Redesign
- [x] [High] Inspect `https://www.angularminds.com/` for company-website scope benchmarks and all 4 live InnoDareDevil/IndiChat URLs; establish original **Bold Architectural Grid** design tokens (`DESIGN_SYSTEM.md`, `UI_UX_GUIDELINES.md`).
- [x] [Critical] Build original multipage interactive redesign prototype under `preview/` (`index.html`, `services.html`, `products.html`, `indichat-organization.html`, `work.html`, `about.html`, `insights.html`, `contact.html`, plus shared `assets/{styles.css,chrome.js,app.js}`) featuring sticky architectural header + mega drawers (`Services`, `Products`), true page-to-page navigation, asymmetric split hero, services-first 3×2 grid & comparison table, dedicated **IndiChat for Organization** flagship page & interactive simulator, full products catalog with GitSQL pricing, filterable architecture/stack/insights grids, FAQ accordion, and dedicated project scoping page.
- [ ] [High] Obtain user sign-off on the multipage `preview/` visual design and navigation structure.
- [ ] [High] Migrate `src/app/globals.css`, `src/components/ui/*`, `src/components/layout/public-nav.tsx`, and `src/components/layout/public-footer.tsx` to implement the Bold Architectural Grid tokens, hairline seams, mega drawers, Electric Indigo + Emerald contrast rules, and reduced-motion variants while keeping existing admin contrast intact.
- [ ] [High] Complete manual keyboard navigation, responsive breakpoint (`375px` / `768px` / `1024px` / `1440px`), and WCAG AA contrast review before release.

## Phase 6: Public Website (Redesign Migration & DB Wiring)
- [ ] [Critical] Redesign `src/app/(website)/page.tsx` and section components (`src/components/sections/*`) to match the approved `preview/index.html` structure (Engineering Services first, Live Products as Proof of Craft) while loading published services, products, case studies, FAQs, and approved testimonials from MongoDB.
- [ ] [Critical] Implement prominent flagship highlight for **IndiChat for Organization** (`https://www.indichat.info/organization`) with interactive module switcher (`Channels`, `Meetings`, `Docs/Boards`, `12-Digit Help`) and honest 3-wave rollout indicators (`Available Today on Web`, `In Active Development`, `Upcoming Roadmap`).
- [ ] [High] Redesign `/services`, `/products`, `/portfolio`, `/industries`, `/about`, `/blog`, `/careers`, `/faq`, and `/contact` routes to match the Bold Architectural Grid system; add `/privacy` and `/terms` once approved legal text is provided.
- [ ] [High] Ensure external product links (`https://www.indichat.info/organization`, `https://www.indichat.info/`, `https://server-heartbeat.innodaredevil.com/`, `https://git-sql.innodaredevil.com/`) use `rel="noopener noreferrer"` and accurate lifecycle badges (`live` vs `in-development` roadmap features).
- [ ] [High] Verify responsive navigation, mobile drawer, privacy boundaries, accessibility, and per-route SEO metadata.

## Phase 7: Services Management
- [ ] [High] Build protected service/category CRUD, publication/order/icon/features/technologies/media/SEO management.
- [ ] [High] Verify dynamic public `/services` and homepage `01 // Engineering Services` grid read published MongoDB records ordered by `sortOrder`.

## Phase 8: Products and SaaS Catalog
- [ ] [High] Build category/product CRUD, lifecycle status (`live`, `beta`, `in-development`, `upcoming`, `concept`, `discontinued`), pricing, features, technologies, media, featured priority, and SEO management.
- [ ] [High] Populate and manage InnoDareDevil's 4 real products (`IndiChat for Organization` featured highlight, `IndiChat`, `ServerHeartbeat`, `GitSQL`) via admin/MongoDB with accurate status and roadmap distinction.
- [ ] [High] Implement/verify public search, category filter, lifecycle filter, sort, detail pages (`/products/[slug]`), and safe external HTTPS launch CTAs.

## Phase 9: Portfolio and Case Studies
- [ ] [High] Build project/category CRUD and public search/filter/detail/related views, powering `06 // Architecture Showcase` and `/portfolio`.
- [ ] [High] Ensure sample architecture blueprints are explicitly labeled `Sample` and client names appear only when `clientNameApproved` is `true`.

## Phase 10: Blog and Content Management
- [ ] [High] Build draft/scheduled/published post, taxonomy, author, search, pagination, safe Markdown rendering, and SEO fields for `/blog`.
- [ ] [High] Verify publication timing (`scheduledAt` / `publishedAt`) and metadata.

## Phase 11: Contact and Inquiry Management
- [ ] [Critical] Align homepage `#inquiry` scoping form and `/contact` page with `POST /api/inquiries/project` (supporting NDA preference and source tracking), plus live MongoDB verification and configurable email notification adapter.
- [ ] [Critical] Complete private admin inquiry workflows: contact inquiry list, search/pagination UI, status updates, internal notes, and live permission/privacy integration tests.

## Phase 12: Admin Dashboard
- [ ] [High] Build responsive navigation, overview KPIs, search/notifications, and permissioned CRUD for services, products, portfolio, blog, FAQs, testimonials, careers/applications, mega-menu navigation items, site settings, media, users, and roles.
- [ ] [High] Implement pagination/filter/sort, destructive-action confirmations, loading/empty/error states; zero inert controls.

## Phase 13: SEO and Performance
- [ ] [High] Add dynamic metadata, Open Graph/Twitter cards, canonical URLs, dynamic `sitemap.xml`, `robots.txt`, JSON-LD structured data (`Organization`, `WebSite`, `SoftwareApplication` for live products, `FAQPage`, `Article`), and redirects.
- [ ] [High] Optimize fonts, images, and client bundles; measure Core Web Vitals and accessibility (Lighthouse / axe).

## Phase 14: Testing and Security
- [ ] [Critical] Add and run unit, integration, UI, and Playwright E2E tests (including mega drawers, hero blueprint tabs, IndiChat Org module switcher, stack filter, architecture tabs, FAQ accordion, inquiry submission, admin auth/RBAC, and `preview/index.html` regression checks).
- [ ] [Critical] Review auth bypass, authorization, input/XSS/NoSQL injection, CSRF, cookies, uploads, rate limits, and secrets; fix all critical/high findings.

## Phase 15: Deployment and Production Readiness
- [ ] [Critical] Complete MongoDB Atlas and Vercel environment/deployment setup; verify production build and preview deployment.
- [ ] [Critical] Document indexes, schema evolution, backup/restore, logging/monitoring, rollback, and operational checklist.
- [ ] [High] Confirm real company contact info, legal copy, email/media/monitoring providers, and production credentials before launch.

Update this tracker as work proceeds; preserve evidence and blockers. See [Development status](DEVELOPMENT_STATUS.md) when a continuation handoff is needed.
