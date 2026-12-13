# Security guidelines

- Treat all client input, query parameters, rich content, and uploaded files as untrusted. Validate with Zod; whitelist filters/sorts and prevent NoSQL operator injection.
- Authenticate and authorize on the server for every privileged operation. Use least privilege for roles, database users, cloud credentials, and deployment secrets.
- Hash passwords using Argon2 or bcrypt; secure HTTP-only cookies; CSRF/origin defenses; login and public-form rate limits; generic auth errors.
- Render rich content through a safe, constrained pipeline. Avoid unsafe HTML injection (`dangerouslySetInnerHTML`); validate link schemes and navigation destinations.
- External product links (`https://www.indichat.info/organization`, `https://www.indichat.info/`, `https://server-heartbeat.innodaredevil.com/`, `https://git-sql.innodaredevil.com/`) must use HTTPS and `rel="noopener noreferrer"` when opening in new tabs.
- Upload only allowlisted types/sizes/dimensions; verify actual content, use provider-signed flows, random/provider IDs, and access controls. Never trust filename or browser MIME alone.
- Keep inquiries, job applications, internal notes, user data, and secrets out of public queries, logs, analytics, and error responses. Define retention/deletion and consent policies before launch.
- Protect against spam with layered rate limits and honeypot/challenge integration as appropriate. Avoid collecting unnecessary personal data.
- Set secure headers and production cookie flags; use TLS. Define CORS narrowly. Keep secrets in environment/provider secret stores, never commit them.
- Log security-relevant admin events without logging passwords, tokens, message bodies, or unnecessary personal data. Monitor auth failures and privileged changes.
- Review dependencies, run static/security checks, and investigate critical/high findings before production.

These controls are design requirements, not a certification or completed audit.
