# Auth0 catalog: Roles

Management API tag `roles`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A role groups permissions (resource server scopes) for role-based access control. Assigning a role to users or groups is end-user data: bindings bound to the Role.

## Resources

### Auth0.Role

Kind: resource · Wave: W1 · Priority: P0 · Status: missing

- **Props:** `name?` (physical name), `description?`, `permissions?` (`{ resourceServer: identifier, permission: scope }[]`)
- **Replacement:** none for GA fields (the EA `type` / `owner_id` fields are create-only and not exposed until GA)
- **Attributes:** `roleId` (`rol_…`), `name`, `description`, `permissions`
- **Lifecycle:** `createRole` (create) · `deleteRole` (delete) · `deleteRolePermissionAssignment` (remove permissions) · `getRole` (read) · `getRolePermission` (observe permissions) · `getRoles` (list) · `postRolePermissionAssignment` (add permissions) · `updateRole` (update)
- **Reconcile:** observe `getRole`; ensure `createRole`; sync `updateRole`; sync permissions by diffing `getRolePermission` (paged) against desired: `postRolePermissionAssignment` for added, `deleteRolePermissionAssignment` for removed
- **Delete:** `deleteRole`
- **Ownership:** name prefix (no metadata field)
- **`list`:** `getRoles` (page, `name_filter` = the stack/stage prefix) filtered by name shape
- **nuke:** none of its own
- **Not found:** 404 "The role does not exist." with no errorCode (probe); patch `RoleNotFound` on status + message
- **Testability:** yes (probe: 0 roles on the tenant)

## Bindings

Assign or remove the role for users and groups, list its members.
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.AssignRoleGroups` | `createRoleGroup` | Role | create:group_roles | missing |
| `Auth0.AssignRoleUsers` | `createRoleUser` | Role | update:roles, create:role_members | missing |
| `Auth0.RemoveRoleGroups` | `deleteRoleGroups` | Role | delete:group_roles | missing |
| `Auth0.ListRoleGroups` | `getRoleGroups` | Role | read:group_roles | missing |
| `Auth0.ListRoleUsers` | `getRoleUser` | Role | read:users, read:roles, read:role_members | missing |

## Event sources

None.

## Testability

yes.

## Priority

P0, wave W1.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createRole` |  | `POST /roles` | create:roles | resource-lifecycle | Role | create |
| `createRoleGroup` |  | `POST /roles/{id}/groups` | create:group_roles | binding | AssignRoleGroups |  |
| `createRoleUser` |  | `POST /roles/{id}/users` | update:roles, create:role_members | binding | AssignRoleUsers |  |
| `deleteRole` |  | `DELETE /roles/{id}` | delete:roles | resource-lifecycle | Role | delete |
| `deleteRoleGroups` |  | `DELETE /roles/{id}/groups` | delete:group_roles | binding | RemoveRoleGroups |  |
| `deleteRolePermissionAssignment` |  | `DELETE /roles/{id}/permissions` | update:roles | resource-lifecycle | Role | remove permissions |
| `getRole` |  | `GET /roles/{id}` | read:roles | resource-lifecycle | Role, GetRole | read |
| `getRoleGroups` |  | `GET /roles/{id}/groups` | read:group_roles | binding | ListRoleGroups |  |
| `getRolePermission` |  | `GET /roles/{id}/permissions` | read:roles | resource-lifecycle | Role | observe permissions |
| `getRoles` |  | `GET /roles` | read:roles | resource-lifecycle | Role, ListRoles | list |
| `getRoleUser` |  | `GET /roles/{id}/users` | read:users, read:roles, read:role_members | binding | ListRoleUsers |  |
| `postRolePermissionAssignment` |  | `POST /roles/{id}/permissions` | update:roles | resource-lifecycle | Role | add permissions |
| `updateRole` |  | `PATCH /roles/{id}` | update:roles | resource-lifecycle | Role | update |
<!-- operations:end -->
