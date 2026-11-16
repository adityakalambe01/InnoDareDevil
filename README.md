# InnoDareDevil

InnoDareDevil builds digital products across software engineering, AI, SaaS, and emerging technologies.

## Current status

Phase 2 (project initialization) is complete. The current app provides a branded static landing shell and Next.js foundation. MongoDB models, authentication, public CMS pages, APIs, and admin features are planned and not implemented yet. Track work in [docs/TODO.md](docs/TODO.md).

## Requirements

- Node.js 20.9 or newer
- npm
- MongoDB is needed once database functionality is implemented (not required for the current static shell)

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The current shell does not connect to MongoDB. `APP_URL` controls the canonical metadata origin; future phases will require database and session configuration.

## Quality checks

```bash
npm run lint
npm run typecheck
APP_URL=https://example.invalid npm run build
```

The build command above uses a placeholder canonical origin for local verification; configure the real HTTPS `APP_URL` in deployment. The production build uses Webpack (`next build --webpack`) to avoid a Turbopack worker port restriction in the development environment. The app is otherwise a standard Vercel-compatible Next.js App Router project. Contact links will be added with the inquiry workflow so the site does not send visitors to an unimplemented route.

## Documentation

Start with [docs/README.md](docs/README.md) for the architecture and planning set, and [docs/DEVELOPMENT_STATUS.md](docs/DEVELOPMENT_STATUS.md) for the continuation handoff. Never place real secrets in committed files; use environment-specific secret stores for deployment.
