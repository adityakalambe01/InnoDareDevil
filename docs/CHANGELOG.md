# Changelog

## 2026-12-14

- Inspected `https://www.angularminds.com/` to benchmark software engineering agency content scope and inspected all four live InnoDareDevil product URLs (`https://server-heartbeat.innodaredevil.com/`, `https://git-sql.innodaredevil.com/`, `http://indichat.info/`, and `https://www.indichat.info/organization`).
- Designed and built an original **8-page Bold Architectural Grid** multipage UI redesign prototype under `preview/` (`index.html`, `services.html`, `products.html`, `indichat-organization.html`, `work.html`, `about.html`, `insights.html`, `contact.html`, plus shared `preview/assets/{styles.css,chrome.js,app.js}`) following **Engineering Services First, Live Products as Proof of Craft** positioning.
- Highlighted **IndiChat for Organization** (`https://www.indichat.info/organization`) both on the home page and on its own dedicated `indichat-organization.html` spotlight page with a 5-tool consolidation breakdown, interactive 4-module console (`Channels`, `Meetings`, `Docs/Boards`, `12-Digit Help`), and staged rollout indicators, alongside live sibling pages/cards for **IndiChat**, **ServerHeartbeat**, and **GitSQL**.
- Updated `docs/TODO.md` and the full documentation suite (`docs/` and `README.md`) to reflect the original Bold Architectural Grid design system, services-first hierarchy, live product catalog details, and Next.js migration roadmap.

## 2026-11-17

- Completed Phase 0 workspace inspection; no existing application files or functionality were present.
- Created Phase 1 project requirements, architecture, data/API/auth designs, security/UI/SEO/testing/deployment plans, roadmap, and master TODO.
- Initialized Phase 2 Next.js 16 App Router, strict TypeScript, Tailwind, ESLint, aliases, error/loading/not-found states, initial responsive brand shell, and environment/error helpers.
- Added Mongoose/Zod, 21 requested domain models plus two auth infrastructure models, cached MongoDB connection, database error normalization, slug/pagination/query helpers, opt-in category seeding, and non-destructive declared-index provisioning.
- Added permission templates, bcrypt login, same-origin mutation checks, MongoDB-backed opaque sessions and login throttles, protected admin dashboard, and explicit one-time admin bootstrap.
- Connected public service, product, portfolio, and blog category filters to database queries; added the public contact page, `POST /api/inquiries/project`, and permission-checked admin inquiry inbox.
- Verified lint, TypeScript, and production Webpack build.
