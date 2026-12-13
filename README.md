# InnoDareDevil

InnoDareDevil (`Dare to Innovate. Build Beyond.`) engineers custom software, multi-tenant SaaS, AI workflows, and cloud systems for startups and enterprises—backed by our own live production platforms: **IndiChat for Organization** (`https://www.indichat.info/organization`), **IndiChat** (`https://www.indichat.info/`), **ServerHeartbeat** (`https://server-heartbeat.innodaredevil.com/`), and **GitSQL** (`https://git-sql.innodaredevil.com/`).

## Current status

- **Multipage UI Redesign Preview (`preview/`):** Built as an original 8-page **Bold Architectural Grid** blueprint (`index.html`, `services.html`, `products.html`, `indichat-organization.html`, `work.html`, `about.html`, `insights.html`, `contact.html` + shared `preview/assets/`), prioritizing custom engineering services first and presenting our 4 live products (with a dedicated **IndiChat for Organization** page) as proof of craft.
- **Next.js Application (`src/`):** Includes Next.js 16 App Router, MongoDB/Mongoose data layer (23 models), admin authentication/RBAC foundation, reusable UI primitives, public DB-backed routes, and `POST /api/inquiries/project` with an initial admin inquiry inbox. Next.js UI redesign migration follows preview approval. Track all tasks in [docs/TODO.md](docs/TODO.md).

## Previewing the UI redesign

Open `preview/index.html` directly in your browser:

```bash
open preview/index.html
```

## Requirements

- Node.js 20.19 or newer (required by Mongoose)
- npm
- MongoDB (Docker Compose or MongoDB Atlas) for public content queries, inquiry submission, authentication, and database tooling

## Local development (Next.js app)

```bash
npm install
cp .env.example .env.local
docker compose --env-file .env.local up -d mongo
npm run dev
```

Open `http://localhost:3000`. The Compose service starts MongoDB on `127.0.0.1:27017`, waits for its authenticated health check, and stores data in the persistent `mongodb_data` volume. `.env.local` supplies both Compose and the app connection string; change the sample local password before starting the container and keep the URI credentials in sync. `APP_URL` controls the canonical metadata origin and same-origin mutation checks.

Stop MongoDB with `docker compose --env-file .env.local down`. This preserves the database volume. To intentionally delete local database data too, use `docker compose --env-file .env.local down --volumes`.

## Database tooling

The development seed is opt-in and creates category taxonomy only. It refuses to run in production and creates no admin account or public product content.

```bash
ALLOW_DEMO_SEED=1 npm run db:seed
npm run db:indexes
```

Run these only with an explicitly configured non-production MongoDB database. Index provisioning creates declared indexes and does not drop undeclared indexes.

To create the first admin, configure `MONGODB_URI` and set the one-time email/password variables in your shell without saving the password in shell history, then run `ALLOW_ADMIN_BOOTSTRAP=1 npm run auth:bootstrap`. Bootstrap refuses to run unless explicitly enabled and no admin exists; remove the switch and credentials immediately afterward.

## Quality checks

```bash
npm run lint
npm run typecheck
APP_URL=https://example.invalid npm run build
```

The build command above uses a placeholder canonical origin for local verification; configure the real HTTPS `APP_URL` in deployment. The production build uses Webpack (`next build --webpack`) to avoid a Turbopack worker port restriction in some development sandboxes.

## Documentation

Start with [docs/README.md](docs/README.md) for the complete documentation index, [docs/TODO.md](docs/TODO.md) for the master task tracker, and [docs/DEVELOPMENT_STATUS.md](docs/DEVELOPMENT_STATUS.md) for the continuation handoff. Never place real secrets in committed files; use environment-specific secret stores for deployment.
