# Environment variables

No application configuration exists yet. Define and validate variables centrally during Phase 2. Exact names may be finalized then; never provide real secret values in this file.

| Variable | Purpose | Required |
|---|---|---|
| `MONGODB_URI` | MongoDB Atlas/local development connection string | Yes |
| `APP_URL` | Canonical HTTP(S) application origin for metadata and redirects; production must use HTTPS | Yes; production builds/deployments must receive the actual canonical origin |
| `SESSION_SECRET` | High-entropy session signing/encryption secret if chosen session design requires it | Yes for that design |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Optional Cloudinary adapter credentials | If selected |
| `EMAIL_PROVIDER_*` | Optional provider-specific notification credentials/config | If selected |
| `RATE_LIMIT_*` | Optional shared rate-limit service/config | If selected |
| `MONITORING_*` | Optional error-monitoring DSN/config | If selected |

Maintain `.env.example` with placeholders only and ensure real `.env*` files are ignored. Validate required values at startup/build according to runtime needs. `APP_URL` must be an origin with no path, query, fragment, or credentials. A production build requires the canonical HTTPS `APP_URL`; for a local build, pass a safe placeholder origin explicitly if `.env.local` contains localhost. Use distinct, rotated credentials per environment and a database account with least privilege. Do not expose server-only secrets through `NEXT_PUBLIC_` variables.
