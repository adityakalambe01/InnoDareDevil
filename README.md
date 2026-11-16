# InnoDareDevil

InnoDareDevil builds digital products across software engineering, AI, SaaS, and emerging technologies.

## Current status

Public website and inquiry intake work is in progress. The app includes a branded public site with database-backed published content routes and filters, a MongoDB/Mongoose data layer, an initial admin login/session flow, reusable UI primitives, and a project inquiry form/API with a partial admin inbox. Local MongoDB runs through Docker Compose; deeper auth and persistence integration checks remain. Track work in [docs/TODO.md](docs/TODO.md).

## Requirements

- Node.js 20.19 or newer (required by Mongoose)
- npm
- MongoDB is required for public content queries, inquiry submission, authentication, and database tooling

## Local development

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

The build command above uses a placeholder canonical origin for local verification; configure the real HTTPS `APP_URL` in deployment. The production build uses Webpack (`next build --webpack`) to avoid a Turbopack worker port restriction in the development environment. The app is otherwise a standard Vercel-compatible Next.js App Router project. The contact form stores project inquiries; admin inquiry management and notification delivery remain to be implemented.

## Documentation

Start with [docs/README.md](docs/README.md) for the architecture and planning set, and [docs/DEVELOPMENT_STATUS.md](docs/DEVELOPMENT_STATUS.md) for the continuation handoff. Never place real secrets in committed files; use environment-specific secret stores for deployment.
