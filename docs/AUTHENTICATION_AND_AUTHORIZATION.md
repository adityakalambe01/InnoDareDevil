# Authentication and authorization design

## Roles

Initial roles: Super Admin, Admin, Content Manager, Editor. Permissions are explicit server-evaluated keys, not role-name checks scattered through UI. The one-time bootstrap creates role templates: Super Admin receives all keys; Admin receives operational access except user/role/audit administration; Content Manager can create and publish public content and manage media/navigation; Editor can read/write drafts but cannot publish or delete. Inquiry, application, subscriber, settings, and security administration are withheld from Content Manager and Editor.

## Session model

Use MongoDB-backed server-managed sessions and HTTP-only cookies, with `Secure` in production, `SameSite=Strict`, eight-hour expiry, server-side revocation, and no client-readable session secrets. Store only a SHA-256 hash of a random 256-bit bearer token. Hash passwords with bcryptjs (work factor 12). Validate login, use persistent MongoDB throttling keyed by client address and email, return generic failure messages, and update last-login safely. Trust forwarded client IP headers only when injected by the hosting proxy; direct Node deployments must overwrite `x-real-ip` and explicitly set `TRUST_CLIENT_IP_HEADER=x-real-ip`. Password reset is not enabled.

## Enforcement

Protect admin layouts for user experience, but enforce authentication and granular authorization inside every server action and Route Handler before access/mutation. Never trust hidden UI controls or client-supplied role IDs. Prevent privilege escalation on role/user changes and keep the system recoverable when disabling admins.

## CSRF and lifecycle

For cookie-authenticated state changes, require an `Origin` matching configured `APP_URL`. Logout clears the browser cookie and revokes the database session. Disabled users and sessions predating a password change are rejected. `npm run auth:bootstrap` creates the first account only when `ALLOW_ADMIN_BOOTSTRAP=1`, valid one-time credentials are provided, and the admin collection is empty. Immediately unset the bootstrap flag/credentials afterward. Never place a default production credential in source or seed scripts.

Detailed threat controls: [Security guidelines](SECURITY_GUIDELINES.md).
