# Changelog

## 2026-11-17

- Completed Phase 0 workspace inspection; no existing application files or functionality were present.
- Created Phase 1 project requirements, architecture, data/API/auth designs, security/UI/SEO/testing/deployment plans, roadmap, and master TODO.
- Initialized Phase 2 Next.js 16 App Router, strict TypeScript, Tailwind, ESLint, aliases, error/loading/not-found states, initial responsive brand shell, and environment/error helpers.
- Verified lint, TypeScript, and production build. Build uses Webpack because Turbopack worker port binding is restricted in this environment.
- Backend feature implementation (MongoDB, auth, APIs, CMS) has not begun.
- Hardened APP_URL validation, mapped public errors to safe messages and fixed status codes, added a root-level error fallback, and removed links to the not-yet-built contact route.
- Started Phase 3: added Mongoose/Zod, 21 requested domain models plus two auth infrastructure models, cached MongoDB connection, database error normalization, slug/pagination/query helpers, opt-in category seeding, and non-destructive declared-index provisioning.
- Verified lint/typecheck/production build and offline model/schema edge cases. Live MongoDB connection, index creation, and seed idempotency remain unverified because no test database is configured.
- Started Phase 4 with permission templates, bcrypt login, same-origin mutation checks, MongoDB-backed opaque sessions and login throttles, protected admin dashboard, and explicit one-time admin bootstrap. Runtime verification still needs MongoDB.
- Started Phase 5 with reusable UI primitives (button, inputs, cards, badges, table, dropdown, dialog, search, pagination, toast and page states) plus reduced-motion and focus treatment.
# Unreleased

- Connected public service, product, portfolio, and blog category filters to their database queries.
- Added the public contact page and project inquiry form/API with validation, bounded input, same-origin enforcement, a honeypot, and persistent throttling.
- Added permission-checked admin inquiry list/update APIs and a project inquiry inbox with status and internal-note controls.
- Verified lint, TypeScript, and production Webpack build after these changes.
