# Auth0 catalog: Jobs

Management API tag `jobs`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Bulk user import and export, verification email jobs, and job status. One-shot end-user operations: bindings.

## Resources

None. Every operation here is a binding or internal.

## Bindings

`ImportUsers` and `ExportUsers` bind a `Connection` (the connection id is injected). `ImportUsers` is a `multipart/form-data` upload and distilled generates its response as `{}` (the API returns the job): both need a distilled patch before the binding.
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.GetJobErrors` | `getErrors` | tenant | create:users, read:users | missing |
| `Auth0.GetJob` | `getJob` | tenant | create:users, read:users | missing |
| `Auth0.ExportUsers` | `postUsersExports` | Connection | read:users | missing |
| `Auth0.ImportUsers` | `postUsersImports` | Connection | create:users | missing |
| `Auth0.SendVerificationEmail` | `postVerificationEmail` | Client | update:users | missing |

## Event sources

None.

## Testability

yes (bindings); imports create users in the test tenant: clean up through the users bindings.

## Priority

P3, wave W6a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `getErrors` |  | `GET /jobs/{id}/errors` | create:users, read:users | binding | GetJobErrors |  |
| `getJob` |  | `GET /jobs/{id}` | create:users, read:users | binding | GetJob |  |
| `postUsersExports` |  | `POST /jobs/users-exports` | read:users | binding | ExportUsers |  |
| `postUsersImports` |  | `POST /jobs/users-imports` | create:users | binding | ImportUsers |  |
| `postVerificationEmail` |  | `POST /jobs/verification-email` | update:users | binding | SendVerificationEmail |  |
<!-- operations:end -->
