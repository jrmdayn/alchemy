# Auth0 catalog: Stats

Management API tag `stats`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Tenant counters (active users, daily logins and signups). Read-only data: bindings.

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.GetActiveUserCount` | `getActiveUsers` | tenant | read:stats | missing |
| `Auth0.GetDailyStats` | `getDaily` | tenant | read:stats | missing |

## Event sources

None.

## Testability

yes (bindings).

## Priority

P3, wave W6c.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `getActiveUsers` |  | `GET /stats/active-users` | read:stats | binding | GetActiveUserCount |  |
| `getDaily` |  | `GET /stats/daily` | read:stats | binding | GetDailyStats |  |
<!-- operations:end -->
