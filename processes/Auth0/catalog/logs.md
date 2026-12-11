# Auth0 catalog: Logs

Management API tag `logs`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Tenant log events (search and read). End-user data: bindings (`ListLogs` with Lucene query, `GetLog`).

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.GetLog` | `getLog` | tenant | read:logs, read:logs_users | missing |
| `Auth0.ListLogs` | `getLogs` | tenant | read:logs, read:logs_users | missing |

## Event sources

None.

## Testability

yes (bindings; the probe read a log entry).

## Priority

P3, wave W6c.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `getLog` |  | `GET /logs/{id}` | read:logs, read:logs_users | binding | GetLog |  |
| `getLogs` |  | `GET /logs` | read:logs, read:logs_users | binding | ListLogs |  |
<!-- operations:end -->
