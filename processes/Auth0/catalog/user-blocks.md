# Auth0 catalog: User blocks

Management API tag `user-blocks`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

End-user data: these operations act on users and their sessions, tokens and devices, which apps create at runtime. They are bindings; there is no resource (out of scope as a resource, see README). A user block is a brute-force lockout of one user or identifier.

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.UnblockUser` | `deleteUserBlock` | tenant | update:users | missing |
| `Auth0.UnblockUserByIdentifier` | `deleteUserBlocks` | tenant | update:users | missing |
| `Auth0.GetUserBlocks` | `getUserBlock` | tenant | read:users | missing |
| `Auth0.GetUserBlocksByIdentifier` | `getUserBlocks` | tenant | read:users | missing |

## Event sources

None.

## Testability

yes (bindings). Note: `GET /user-blocks?identifier=` hung for more than 180 s on the rate-limited free tenant during the catalog probe (likely 429 retries under the "Global limit has been reached" limit): bound the binding test's retries.

## Priority

P3, wave W6a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `deleteUserBlock` |  | `DELETE /user-blocks/{id}` | update:users | binding | UnblockUser |  |
| `deleteUserBlocks` |  | `DELETE /user-blocks` | update:users | binding | UnblockUserByIdentifier |  |
| `getUserBlock` |  | `GET /user-blocks/{id}` | read:users | binding | GetUserBlocks |  |
| `getUserBlocks` |  | `GET /user-blocks` | read:users | binding | GetUserBlocksByIdentifier |  |
<!-- operations:end -->
