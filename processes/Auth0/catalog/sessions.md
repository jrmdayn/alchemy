# Auth0 catalog: Sessions

Management API tag `sessions`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

End-user data: these operations act on users and their sessions, tokens and devices, which apps create at runtime. They are bindings; there is no resource (out of scope as a resource, see README).

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.DeleteSession` | `deleteSession` | tenant | delete:sessions | missing |
| `Auth0.GetSession` | `getSession` | tenant | read:sessions | missing |
| `Auth0.RevokeSession` | `revokeSession` | tenant | delete:sessions, delete:refresh_tokens | missing |
| `Auth0.UpdateSession` | `updateSession` | tenant | update:sessions | missing |

## Event sources

None.

## Testability

yes (bindings; a session exists only after a real login: the tests drive a password grant or skip read paths).

## Priority

P3, wave W6a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `deleteSession` |  | `DELETE /sessions/{id}` | delete:sessions | binding | DeleteSession |  |
| `getSession` |  | `GET /sessions/{id}` | read:sessions | binding | GetSession |  |
| `revokeSession` |  | `POST /sessions/{id}/revoke` | delete:sessions, delete:refresh_tokens | binding | RevokeSession |  |
| `updateSession` |  | `PATCH /sessions/{id}` | update:sessions | binding | UpdateSession |  |
<!-- operations:end -->
