# Environment variables

Application configuration is validated centrally in `src/lib/env.ts`. Never provide real secret values in this file.

| Variable | Purpose | Required |
|---|---|---|
| `MONGODB_URI` | MongoDB Atlas/local development connection string | Yes |
| `MONGO_ROOT_USERNAME`, `MONGO_ROOT_PASSWORD` | Local Compose MongoDB initialization credentials; used by Docker Compose, not production deployment | For local Docker development |
| `APP_URL` | Canonical HTTP(S) application origin for metadata and redirects; production must use HTTPS | Yes; production builds/deployments must receive the actual canonical origin |
| `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_PASSWORD` | One-time credentials consumed by explicit `auth:bootstrap`; never set as lasting deployment secrets | Only during initial bootstrap |
| `ALLOW_ADMIN_BOOTSTRAP` | Explicit one-time bootstrap switch; remove immediately after use | Only during initial bootstrap |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Optional Cloudinary adapter credentials | If selected |
| `EMAIL_PROVIDER_*` | Optional provider-specific notification credentials/config | If selected |
| `RATE_LIMIT_*` | Optional shared rate-limit service/config | If selected |
| `MONITORING_*` | Optional error-monitoring DSN/config | If selected |
| `TRUST_CLIENT_IP_HEADER` | Set to `x-real-ip` only when a trusted reverse proxy overwrites that header | Optional for self-hosted rate limiting |

Maintain `.env.example` with local-only placeholders and ensure real `.env*` files are ignored. `compose.yaml` requires the local Mongo root username/password and binds MongoDB only to localhost. Change the example password before starting the container. The matching local `MONGODB_URI` authenticates against `admin`; production should use a separate least-privilege database user, not these local root credentials. Validate required values at startup/build according to runtime needs. `APP_URL` must be an origin with no path, query, fragment, or credentials. A production build requires the canonical HTTPS `APP_URL`; for a local build, pass a safe placeholder origin explicitly if `.env.local` contains localhost. Use distinct, rotated credentials per environment and a database account with least privilege. Do not expose server-only secrets through `NEXT_PUBLIC_` variables.

Mongoose 9 requires Node.js 20.19 or newer. Database connection and index scripts require `MONGODB_URI`; they do not require `APP_URL`.
