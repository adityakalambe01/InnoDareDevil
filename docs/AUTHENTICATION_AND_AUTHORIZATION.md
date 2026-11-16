# Authentication and authorization design

## Roles

Initial roles: Super Admin, Admin, Content Manager, Editor. Implement permissions as explicit server-evaluated keys, not role-name checks scattered through UI. Suggested domains: content read/write/publish/delete per resource; inquiry read/update; applicant read/update; media manage; settings manage; user/role manage; audit read. Super Admin has full access. Exact role-permission matrix must be finalized before Phase 4 implementation.

## Session model

Use secure server-managed sessions and HTTP-only cookies, with `Secure` in production, suitable `SameSite`, bounded expiry, rotation/revocation behavior, and no client-readable session secrets. Hash passwords with Argon2 or bcrypt. Validate login, rate-limit attempts, return generic failure messages, and update last-login/audit data safely. Password reset, if enabled, uses expiring, single-use, hashed tokens and no account enumeration.

## Enforcement

Protect admin layouts for user experience, but enforce authentication and granular authorization inside every server action and Route Handler before access/mutation. Never trust hidden UI controls or client-supplied role IDs. Prevent privilege escalation on role/user changes and keep the system recoverable when disabling admins.

## CSRF and lifecycle

For cookie-authenticated state changes, apply origin checks and an appropriate CSRF strategy. Logout invalidates session state. Define inactive-user behavior, session revocation, admin bootstrap, credential rotation, recovery, and audit events before launch. Never place a default production credential in source or seed scripts.

Detailed threat controls: [Security guidelines](SECURITY_GUIDELINES.md).
