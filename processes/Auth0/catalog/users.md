# Auth0 catalog: Users

Management API tag `users`. Distilled: `@distilled.cloud/auth0` (GA) and `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

End-user data: these operations act on users and their sessions, tokens and devices, which apps create at runtime. They are bindings; there is no resource (out of scope as a resource, see README). Users are what applications create at runtime (sign-up handlers, admin tools, migrations); a stack never declares them. Assignments that bind a deployed resource (`AssignUserRoles` with a Role) take the user id at runtime.

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.CreateUser` | `createUser` | Connection | create:users | missing |
| `Auth0.AssignUserRoles` | `createUserRole` | Role | update:users, create:role_members | missing |
| `Auth0.DeleteUserAuthenticationMethods` | `deleteAuthenticationMethods` | tenant | delete:authentication_methods | missing |
| `Auth0.DeleteUserAuthenticationMethod` | `deleteAuthenticationMethodsByAuthenticationMethodId` | tenant | delete:authentication_methods | missing |
| `Auth0.DeleteUserAuthenticators` | `deleteAuthenticators` | tenant | delete:guardian_enrollments | missing |
| `Auth0.DeleteUserMultifactorProvider` | `deleteMultifactorByProvider` | tenant | update:users | missing |
| `Auth0.RemoveUserPermissions` | `deletePermissions` | ResourceServer | update:users | missing |
| `Auth0.DeleteUserRefreshTokens` | `deleteRefreshTokensForUser` | tenant | delete:refresh_tokens | missing |
| `Auth0.DeleteUserSessions` | `deleteSessionsForUser` | tenant | delete:sessions | missing |
| `Auth0.DeleteUser` | `deleteUser` | tenant | delete:users, delete:current_user | missing |
| `Auth0.DeleteUserConsentSigningKey` | `deleteUserConsentSigningKey` | tenant | update:users | missing (EA) |
| `Auth0.UnlinkUserIdentity` | `deleteUserIdentity` | tenant | update:users, update:current_user_identities | missing |
| `Auth0.RemoveUserRoles` | `deleteUserRoles` | Role | update:users, delete:role_members | missing |
| `Auth0.ListUserAuthenticationMethods` | `getAuthenticationMethods` | tenant | read:authentication_methods | missing |
| `Auth0.GetUserAuthenticationMethod` | `getAuthenticationMethodsByAuthenticationMethodId` | tenant | read:authentication_methods | missing |
| `Auth0.ListUserConnectedAccounts` | `getConnectedAccounts` | tenant | read:users | missing |
| `Auth0.ListUserEnrollments` | `getEnrollments` | tenant | read:users, read:current_user | missing |
| `Auth0.ListUserLogs` | `getLogsByUser` | tenant | read:logs, read:logs_users | missing |
| `Auth0.ListUserPermissions` | `getPermissions` | tenant | read:users | missing |
| `Auth0.ListUserRefreshTokens` | `getRefreshTokensForUser` | tenant | read:refresh_tokens | missing |
| `Auth0.ListUserSessions` | `getSessionsForUser` | tenant | read:sessions | missing |
| `Auth0.GetUser` | `getUser` | tenant | read:users, read:current_user, read:user_idp_tokens | missing |
| `Auth0.GetUserConsentSigningKey` | `getUserConsentSigningKey` | tenant | read:users | missing (EA) |
| `Auth0.ListUserConsentSigningKeys` | `getUserConsentSigningKeys` | tenant | read:users | missing (EA) |
| `Auth0.ListUserPermissionRoleSources` | `getUserEffectivePermissionRoleSources` | tenant | read:user_permission_source_roles | missing |
| `Auth0.ListUserEffectivePermissions` | `getUserEffectivePermissions` | tenant | read:user_effective_permissions | missing |
| `Auth0.ListUserEffectiveRoles` | `getUserEffectiveRoles` | tenant | read:user_effective_roles | missing |
| `Auth0.ListUserGroups` | `getUserGroups` | tenant | read:groups | missing |
| `Auth0.ListUserOrganizations` | `getUserOrganizations` | tenant | read:organizations | missing |
| `Auth0.ListUserRoles` | `getUserRoles` | tenant | read:users, read:roles, read:role_members | missing |
| `Auth0.ListUserRoleSourceGroups` | `getUserRoleSourceGroups` | tenant | read:user_role_source_groups | missing |
| `Auth0.ListUsers` | `getUsers` | tenant | read:users, read:user_idp_tokens | missing |
| `Auth0.UpdateUserAuthenticationMethod` | `patchAuthenticationMethodsByAuthenticationMethodId` | tenant | update:authentication_methods | missing |
| `Auth0.CreateUserAuthenticationMethod` | `postAuthenticationMethods` | tenant | create:authentication_methods | missing |
| `Auth0.ClearUserRiskAssessors` | `postClearAssessors` | tenant | update:users | missing |
| `Auth0.LinkUserIdentity` | `postIdentities` | tenant | update:users, update:current_user_identities | missing |
| `Auth0.InvalidateUserRememberBrowser` | `postInvalidateRememberBrowser` | tenant | update:users | missing |
| `Auth0.AssignUserPermissions` | `postPermissions` | ResourceServer | update:users | missing |
| `Auth0.RegenerateUserRecoveryCode` | `postRecoveryCodeRegeneration` | tenant | update:users | missing |
| `Auth0.ReplaceUserAuthenticationMethods` | `putAuthenticationMethods` | tenant | update:authentication_methods | missing |
| `Auth0.RevokeUserAccess` | `revokeUserAccess` | tenant | delete:sessions, delete:refresh_tokens | missing |
| `Auth0.UpdateUser` | `updateUser` | tenant | update:users, update:users_app_metadata, update:current_user_metadata | missing |

## Event sources

None.

## Testability

yes (bindings; tests create users through `CreateUser` and delete them in the same test).

## Priority

P2 (`CreateUser`, `GetUser`, `UpdateUser`, `DeleteUser`, roles), P3 (the rest). Wave W6a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createUser` |  | `POST /users` | create:users | binding | CreateUser |  |
| `createUserRole` |  | `POST /users/{id}/roles` | update:users, create:role_members | binding | AssignUserRoles |  |
| `deleteAuthenticationMethods` |  | `DELETE /users/{id}/authentication-methods` | delete:authentication_methods | binding | DeleteUserAuthenticationMethods |  |
| `deleteAuthenticationMethodsByAuthenticationMethodId` |  | `DELETE /users/{id}/authentication-methods/{authentication_method_id}` | delete:authentication_methods | binding | DeleteUserAuthenticationMethod |  |
| `deleteAuthenticators` |  | `DELETE /users/{id}/authenticators` | delete:guardian_enrollments | binding | DeleteUserAuthenticators |  |
| `deleteMultifactorByProvider` |  | `DELETE /users/{id}/multifactor/{provider}` | update:users | binding | DeleteUserMultifactorProvider |  |
| `deletePermissions` |  | `DELETE /users/{id}/permissions` | update:users | binding | RemoveUserPermissions |  |
| `deleteRefreshTokensForUser` |  | `DELETE /users/{user_id}/refresh-tokens` | delete:refresh_tokens | binding | DeleteUserRefreshTokens |  |
| `deleteSessionsForUser` |  | `DELETE /users/{user_id}/sessions` | delete:sessions | binding | DeleteUserSessions |  |
| `deleteUser` |  | `DELETE /users/{id}` | delete:users, delete:current_user | binding | DeleteUser |  |
| `deleteUserConsentSigningKey` | EA | `DELETE /users/{id}/consent-signing-keys/{kid}` | update:users | binding | DeleteUserConsentSigningKey |  |
| `deleteUserIdentity` |  | `DELETE /users/{id}/identities/{provider}/{user_id}` | update:users, update:current_user_identities | binding | UnlinkUserIdentity |  |
| `deleteUserRoles` |  | `DELETE /users/{id}/roles` | update:users, delete:role_members | binding | RemoveUserRoles |  |
| `getAuthenticationMethods` |  | `GET /users/{id}/authentication-methods` | read:authentication_methods | binding | ListUserAuthenticationMethods |  |
| `getAuthenticationMethodsByAuthenticationMethodId` |  | `GET /users/{id}/authentication-methods/{authentication_method_id}` | read:authentication_methods | binding | GetUserAuthenticationMethod |  |
| `getConnectedAccounts` |  | `GET /users/{id}/connected-accounts` | read:users | binding | ListUserConnectedAccounts |  |
| `getEnrollments` |  | `GET /users/{id}/enrollments` | read:users, read:current_user | binding | ListUserEnrollments |  |
| `getLogsByUser` |  | `GET /users/{id}/logs` | read:logs, read:logs_users | binding | ListUserLogs |  |
| `getPermissions` |  | `GET /users/{id}/permissions` | read:users | binding | ListUserPermissions |  |
| `getRefreshTokensForUser` |  | `GET /users/{user_id}/refresh-tokens` | read:refresh_tokens | binding | ListUserRefreshTokens |  |
| `getSessionsForUser` |  | `GET /users/{user_id}/sessions` | read:sessions | binding | ListUserSessions |  |
| `getUser` |  | `GET /users/{id}` | read:users, read:current_user, read:user_idp_tokens | binding | GetUser |  |
| `getUserConsentSigningKey` | EA | `GET /users/{id}/consent-signing-keys/{kid}` | read:users | binding | GetUserConsentSigningKey |  |
| `getUserConsentSigningKeys` | EA | `GET /users/{id}/consent-signing-keys` | read:users | binding | ListUserConsentSigningKeys |  |
| `getUserEffectivePermissionRoleSources` |  | `GET /users/{id}/effective-permissions/sources/effective-roles` | read:user_permission_source_roles | binding | ListUserPermissionRoleSources |  |
| `getUserEffectivePermissions` |  | `GET /users/{id}/effective-permissions` | read:user_effective_permissions | binding | ListUserEffectivePermissions |  |
| `getUserEffectiveRoles` |  | `GET /users/{id}/effective-roles` | read:user_effective_roles | binding | ListUserEffectiveRoles |  |
| `getUserGroups` |  | `GET /users/{id}/groups` | read:groups | binding | ListUserGroups |  |
| `getUserOrganizations` |  | `GET /users/{id}/organizations` | read:organizations | binding | ListUserOrganizations |  |
| `getUserRoles` |  | `GET /users/{id}/roles` | read:users, read:roles, read:role_members | binding | ListUserRoles |  |
| `getUserRoleSourceGroups` |  | `GET /users/{id}/effective-roles/sources/groups` | read:user_role_source_groups | binding | ListUserRoleSourceGroups |  |
| `getUsers` |  | `GET /users` | read:users, read:user_idp_tokens | binding | ListUsers |  |
| `patchAuthenticationMethodsByAuthenticationMethodId` |  | `PATCH /users/{id}/authentication-methods/{authentication_method_id}` | update:authentication_methods | binding | UpdateUserAuthenticationMethod |  |
| `postAuthenticationMethods` |  | `POST /users/{id}/authentication-methods` | create:authentication_methods | binding | CreateUserAuthenticationMethod |  |
| `postClearAssessors` |  | `POST /users/{id}/risk-assessments/clear` | update:users | binding | ClearUserRiskAssessors |  |
| `postIdentities` |  | `POST /users/{id}/identities` | update:users, update:current_user_identities | binding | LinkUserIdentity |  |
| `postInvalidateRememberBrowser` |  | `POST /users/{id}/multifactor/actions/invalidate-remember-browser` | update:users | binding | InvalidateUserRememberBrowser |  |
| `postPermissions` |  | `POST /users/{id}/permissions` | update:users | binding | AssignUserPermissions |  |
| `postRecoveryCodeRegeneration` |  | `POST /users/{id}/recovery-code-regeneration` | update:users | binding | RegenerateUserRecoveryCode |  |
| `putAuthenticationMethods` |  | `PUT /users/{id}/authentication-methods` | update:authentication_methods | binding | ReplaceUserAuthenticationMethods |  |
| `revokeUserAccess` |  | `POST /users/{id}/revoke-access` | delete:sessions, delete:refresh_tokens | binding | RevokeUserAccess |  |
| `updateUser` |  | `PATCH /users/{id}` | update:users, update:users_app_metadata, update:current_user_metadata | binding | UpdateUser |  |
<!-- operations:end -->
