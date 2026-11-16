# Architecture decisions

## Accepted constraints and proposed decisions

| ID | Decision | Reason/status |
|---|---|---|
| D-001 | MongoDB with Mongoose is the primary and only application database. | Explicit project constraint. |
| D-002 | Use Next.js App Router with strict TypeScript and server-first rendering. | Explicit stack and suitable public content delivery. |
| D-003 | Keep public site and admin in one Next.js app, with feature/domain modules and server-enforced authorization. | Initial architecture proposal; validate as app is initialized. |
| D-004 | Public queries expose published content; private records remain behind authorized server operations. | Privacy and publishing requirements. |
| D-005 | Use references for separately managed entities and embed bounded value objects. | Proposed data-modeling approach; validate per schema. |
| D-006 | Use configurable cloud media and email adapters rather than binding app behavior to unavailable credentials. | Credentials/provider not supplied. |
| D-007 | Do not fabricate company facts, legal statements, product launches, testimonials, or customer results. | Accuracy and authorization requirement. |

## Pending decisions

Select compatible dependency versions and session strategy; finalize role-permission matrix; choose rich-text format/editor, email/media/monitoring providers, rate-limit implementation, test DB approach, public domain/canonical origin, legal copy, and content-retention policy. Resolve during the relevant phase and record evidence and tradeoffs here.
