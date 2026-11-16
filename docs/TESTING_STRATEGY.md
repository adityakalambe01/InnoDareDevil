# Testing strategy

Testing is planned; no test suite currently exists. Per project instruction, checks should be added and executed at the appropriate implementation milestones.

- Unit: slug/pagination/query utilities, permission logic, validation schemas, domain rules, error mapping.
- Integration: MongoDB/Mongoose behavior, auth/session lifecycle, authorization, CRUD, publication filtering, inquiry privacy, upload validation.
- UI: accessible forms/components, loading/error/empty states, interactions with React Testing Library.
- End to end: public navigation and browsing, inquiry submission, admin login, denied access, content CRUD/publish, role boundaries.
- Quality gates: lint, TypeScript strict check, focused tests, full tests, production build; security/dependency review before release.
- Use isolated test DB/configuration and deterministic fixtures. Never run destructive tests against production. Avoid brittle assertions on implementation details.

Acceptance is based on behavior and security boundaries, not only code coverage. Record commands, environment, result, and unresolved failures in TODO/status documentation. Do not report tests as passed unless run.
