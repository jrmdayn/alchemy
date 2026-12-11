# Auth0 catalog: Tickets

Management API tag `tickets`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Email-verification and password-change tickets: links a runtime creates for one user. One-shot end-user operations: bindings.

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.CreateEmailVerificationTicket` | `postEmailVerification` | tenant | create:user_tickets | missing |
| `Auth0.CreatePasswordChangeTicket` | `postPasswordChange` | tenant | create:user_tickets | missing |

## Event sources

None.

## Testability

yes (bindings; needs a user created through `CreateUser`).

## Priority

P3, wave W6a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `postEmailVerification` |  | `POST /tickets/email-verification` | create:user_tickets | binding | CreateEmailVerificationTicket |  |
| `postPasswordChange` |  | `POST /tickets/password-change` | create:user_tickets | binding | CreatePasswordChangeTicket |  |
<!-- operations:end -->
