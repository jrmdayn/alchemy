# Auth0 catalog: Groups

Management API tag `groups`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Groups are synchronized from enterprise directories (directory provisioning, SCIM); the API has no create operation. They are end-user data: reads, deletes and role assignments are bindings.

## Resources

None. Every operation here is a binding or internal.

## Bindings

Role assignment bindings bind a `Role` and take group ids at runtime.
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.AssignGroupRoles` | `createGroupRole` | Role | create:group_roles | missing |
| `Auth0.DeleteGroup` | `deleteGroup` | tenant | delete:groups | missing |
| `Auth0.RemoveGroupRoles` | `deleteGroupRoles` | Role | delete:group_roles | missing |
| `Auth0.GetGroup` | `getGroup` | tenant | read:groups | missing |
| `Auth0.ListGroupMembers` | `getGroupMembers` | tenant | read:group_members | missing |
| `Auth0.ListGroupRoles` | `getGroupRoles` | tenant | read:group_roles | missing |
| `Auth0.ListGroups` | `getGroups` | tenant | read:groups | missing |

## Event sources

None.

## Testability

limited — groups only exist once a directory syncs (probe: `GET /groups` → 200 empty; a malformed id → 400 `invalid_uri`, a real-format missing id → 404 errorCode `inexistent_group`).

## Priority

P3, wave W6b.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createGroupRole` |  | `POST /groups/{id}/roles` | create:group_roles | binding | AssignGroupRoles |  |
| `deleteGroup` |  | `DELETE /groups/{id}` | delete:groups | binding | DeleteGroup |  |
| `deleteGroupRoles` |  | `DELETE /groups/{id}/roles` | delete:group_roles | binding | RemoveGroupRoles |  |
| `getGroup` |  | `GET /groups/{id}` | read:groups | binding | GetGroup |  |
| `getGroupMembers` |  | `GET /groups/{id}/members` | read:group_members | binding | ListGroupMembers |  |
| `getGroupRoles` |  | `GET /groups/{id}/roles` | read:group_roles | binding | ListGroupRoles |  |
| `getGroups` |  | `GET /groups` | read:groups | binding | ListGroups |  |
<!-- operations:end -->
