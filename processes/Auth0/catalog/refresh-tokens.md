# Auth0 catalog: Refresh tokens

Management API tag `refresh-tokens`. Distilled: `@distilled.cloud/auth0` (GA) and `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

End-user data: these operations act on users and their sessions, tokens and devices, which apps create at runtime. They are bindings; there is no resource (out of scope as a resource, see README).

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.DeleteRefreshToken` | `deleteRefreshToken` | tenant | delete:refresh_tokens | missing |
| `Auth0.GetRefreshToken` | `getRefreshToken` | tenant | read:refresh_tokens | missing |
| `Auth0.ListRefreshTokens` | `getRefreshTokens` | tenant | read:refresh_tokens | missing (EA) |
| `Auth0.RevokeRefreshTokens` | `revokeRefreshTokens` | tenant | delete:refresh_tokens | missing (EA) |
| `Auth0.UpdateRefreshToken` | `updateRefreshToken` | tenant | update:refresh_tokens | missing |

## Event sources

None.

## Testability

yes (bindings; `ListRefreshTokens` is EA and requires `user_id`: probe → 400 "Missing required property: user_id").

## Priority

P3, wave W6a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `deleteRefreshToken` |  | `DELETE /refresh-tokens/{id}` | delete:refresh_tokens | binding | DeleteRefreshToken |  |
| `getRefreshToken` |  | `GET /refresh-tokens/{id}` | read:refresh_tokens | binding | GetRefreshToken |  |
| `getRefreshTokens` | EA | `GET /refresh-tokens` | read:refresh_tokens | binding | ListRefreshTokens |  |
| `revokeRefreshTokens` | EA | `POST /refresh-tokens/revoke` | delete:refresh_tokens | binding | RevokeRefreshTokens |  |
| `updateRefreshToken` |  | `PATCH /refresh-tokens/{id}` | update:refresh_tokens | binding | UpdateRefreshToken |  |
<!-- operations:end -->
