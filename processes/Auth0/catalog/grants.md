# Auth0 catalog: Grants (user consents)

Management API tag `grants`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

End-user data: these operations act on users and their sessions, tokens and devices, which apps create at runtime. They are bindings; there is no resource (out of scope as a resource, see README). A grant is a user's consent for a client to access an API.

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.DeleteGrant` | `deleteGrant` | tenant | delete:grants | missing |
| `Auth0.DeleteUserGrants` | `deleteGrantsByUserId` | tenant | delete:grants | missing |
| `Auth0.ListGrants` | `getGrants` | tenant | read:grants | missing |

## Event sources

None.

## Testability

yes (bindings).

## Priority

P3, wave W6a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `deleteGrant` |  | `DELETE /grants/{id}` | delete:grants | binding | DeleteGrant |  |
| `deleteGrantsByUserId` |  | `DELETE /grants` | delete:grants | binding | DeleteUserGrants |  |
| `getGrants` |  | `GET /grants` | read:grants | binding | ListGrants |  |
<!-- operations:end -->
