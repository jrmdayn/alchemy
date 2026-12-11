# Auth0 catalog: Organizations

Management API tag `organizations`. Distilled: `@distilled.cloud/auth0` (GA) and `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Organizations model a B2B application's customers: each has its own branding, enabled connections (which login methods its members see), discovery domains (home-realm discovery by email domain), and the client grants and clients it may use. Members, member roles and invitations are end-user data: bindings, so that a runtime can provision a customer (create an invitation, add members) at sign-up time.

## Resources

### Auth0.Organization

Kind: resource · Wave: W1 · Priority: P0 · Status: missing

- **Props:** `name?` (physical name, lowercase, ≤ 50 chars, updatable), `displayName?`, `branding?` (`logoUrl`, `colors`), `metadata?` (≤ 25 keys, values ≤ 255 chars), `enabledConnections?` (`{ connection, assignMembershipOnLogin?, showAsButton?, isSignupEnabled? }[]`), `tokenQuota?`, `thirdPartyClientAccess?`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `organizationId` (`org_…`), `name`, `displayName`, `metadata`, `enabledConnections`
- **Lifecycle:** `createOrganization` (create) · `deleteEnabledConnectionsByConnectionId` (remove an enabled connection) · `deleteOrganization` (delete) · `getEnabledConnections` (observe enabled connections) · `getEnabledConnectionsByConnectionId` (read one enabled connection) · `getNameByName` (observe by name (adoption, create race)) · `getOrganization` (read) · `getOrganizations` (list) · `patchEnabledConnectionsByConnectionId` (sync an enabled connection's settings) · `postEnabledConnections` (add an enabled connection) · `updateOrganization` (update)
- **Reconcile:** observe by id (`getOrganization`), else `getNameByName`; ensure `createOrganization` (409 → re-observe by name); sync `updateOrganization` (name included: an org name is updatable); sync enabled connections by diffing `getEnabledConnections` against desired (`postEnabledConnections` / `patchEnabledConnectionsByConnectionId` / `deleteEnabledConnectionsByConnectionId`)
- **Delete:** `deleteOrganization`; missing is success (deletes its members' memberships, not the users)
- **Ownership:** `metadata` markers (25 keys available)
- **`list`:** `getOrganizations` (page/checkpoint) filtered by markers
- **nuke:** none of its own (its sub-resources declare `dependsOn: ["Auth0.Organization"]`)
- **Not found:** 404 "No organization found by that id or name" (probe, no errorCode); sub-endpoints answer "No organization found by that id"; patch `OrganizationNotFound` (match on message, as there is no code)
- **Testability:** yes (Free plan allows a small number of organizations; the probe saw 0)

### Auth0.OrganizationDiscoveryDomain

Kind: resource · Wave: W5b · Priority: P2 · Status: missing

- **Props:** `organization`, `domain`, `status?` (`pending` | `verified`), `useForOrganizationDiscovery?`
- **Replacement:** `organization`, `domain`
- **Attributes:** `discoveryDomainId`, `domain`, `status`, `verificationTxt`, `verificationHost` (the TXT record to create)
- **Lifecycle:** `deleteDiscoveryDomainsByDiscoveryDomainId` (delete) · `getDiscoveryDomains` (list) · `getDiscoveryDomainsByDiscoveryDomainId` (read) · `getNameByDiscoveryDomain` (observe by domain (adoption, create race)) · `patchDiscoveryDomainsByDiscoveryDomainId` (update / mark verified) · `postDiscoveryDomains` (create)
- **Reconcile:** observe by id, else `getNameByDiscoveryDomain`; ensure `postDiscoveryDomains` (409 → observe by domain); sync `patchDiscoveryDomainsByDiscoveryDomainId`
- **Delete:** `deleteDiscoveryDomainsByDiscoveryDomainId`
- **Ownership:** inherits the owned organization
- **`list`:** per owned organization: `getDiscoveryDomains`
- **nuke:** `dependsOn: ["Auth0.Organization"]`
- **Testability:** yes (status `pending` without DNS; a TXT record in the Cloudflare test zone proves `verified` in a gated case)

### Auth0.OrganizationClientGrant

Kind: resource · Wave: W5b · Priority: P2 · Status: missing

Associates a client grant with an organization, so the grant's client can request tokens for that organization.

- **Props:** `organization`, `clientGrant`
- **Replacement:** every prop (existence-only)
- **Attributes:** `organizationId`, `grantId`, `clientId`, `audience`, `scope`
- **Lifecycle:** `createOrganizationClientGrants` (create) · `deleteClientGrantsByGrantId` (delete) · `getOrganizationClientGrants` (read / list)
- **Reconcile:** observe `getOrganizationClientGrants` filtered by `grant_ids`; if missing, `createOrganizationClientGrants` (409 → observed)
- **Delete:** `deleteClientGrantsByGrantId`
- **Ownership:** inherits the owned organization
- **`list`:** per owned organization
- **nuke:** `dependsOn: ["Auth0.Organization", "Auth0.ClientGrant"]`
- **Testability:** yes (the grant needs `organization_usage` set)

### Auth0.OrganizationClient

Kind: resource · Wave: W5b · Priority: P3 · Status: missing

Early Access: which clients an organization may use (app entitlements, with `is_app_entitlement_active`).

- **Props:** `organization`, `client`, settings per the EA schema
- **Replacement:** `organization`, `client`
- **Attributes:** `organizationId`, `clientId`
- **Lifecycle:** `createOrganizationClient` (create) · `deleteOrganizationClients` (delete) · `getOrganizationClient` (read) · `getOrganizationClients` (list) · `updateOrganizationClient` (update)
- **Reconcile:** observe `getOrganizationClient`; ensure `createOrganizationClient`; sync `updateOrganizationClient`
- **Delete:** `deleteOrganizationClients` with the one client id
- **Ownership:** inherits the owned organization
- **`list`:** per owned organization: `getOrganizationClients`
- **nuke:** `dependsOn: ["Auth0.Organization", "Auth0.Client"]`
- **Testability:** limited — EA: probe the create in the wave; on a 403 mark it blocked (vendor approval) with the exact error

## Bindings

Runtime provisioning: a sign-up handler invites a user (`CreateOrganizationInvitation`) or adds members (`AddOrganizationMembers`), bound to one `Organization`. Runtime creation of whole organizations (one per customer at sign-up) would reuse `createOrganization` as a binding; that is an open decision (see README). The EA `/organizations/{id}/connections` endpoints are the successor of `enabled_connections` and are `internal` until they are GA.
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.AssignOrganizationGroupRoles` | `createOrganizationGroupRole` | Organization | create:organization_group_roles | missing |
| `Auth0.AssignOrganizationMemberRoles` | `createOrganizationMemberRole` | Organization | create:organization_member_roles | missing |
| `Auth0.DeleteOrganizationInvitation` | `deleteInvitationsByInvitationId` | Organization | delete:organization_invitations | missing |
| `Auth0.RemoveOrganizationMembers` | `deleteMembers` | Organization | delete:organization_members | missing |
| `Auth0.RemoveOrganizationGroupRoles` | `deleteOrganizationGroupRoles` | Organization | delete:organization_group_roles | missing |
| `Auth0.RemoveOrganizationMemberRoles` | `deleteOrganizationMemberRoles` | Organization | delete:organization_member_roles | missing |
| `Auth0.ListOrganizationInvitations` | `getInvitations` | Organization | read:organization_invitations | missing |
| `Auth0.GetOrganizationInvitation` | `getInvitationsByInvitationId` | Organization | read:organization_invitations | missing |
| `Auth0.ListOrganizationGroupRoles` | `getOrganizationGroupRoles` | Organization | read:organization_group_roles | missing |
| `Auth0.ListOrganizationGroups` | `getOrganizationGroups` | Organization | read:organization_groups | missing |
| `Auth0.ListOrganizationMemberEffectiveRoles` | `getOrganizationMemberEffectiveRoles` | Organization | read:organization_member_effective_roles | missing |
| `Auth0.ListOrganizationMemberRoles` | `getOrganizationMemberRoles` | Organization | read:organization_member_roles | missing |
| `Auth0.ListOrganizationMemberRoleSourceGroups` | `getOrganizationMemberRoleSourceGroups` | Organization | read:organization_member_role_source_groups | missing |
| `Auth0.ListOrganizationMembers` | `getOrganizationMembers` | Organization | read:organization_members | missing |
| `Auth0.ListOrganizationRoleGroups` | `getOrganizationRoleGroups` | Organization | read:roles, read:organization_groups | missing (EA) |
| `Auth0.ListOrganizationRoleMembers` | `getOrganizationRoleMembers` | Organization | read:roles, read:organization_members | missing (EA) |
| `Auth0.CreateOrganizationInvitation` | `postInvitations` | Organization | create:organization_invitations | missing |
| `Auth0.AddOrganizationMembers` | `postMembers` | Organization | create:organization_members | missing |

## Event sources

None.

## Testability

yes.

## Priority

P0 (Organization, wave W1), P2 (sub-resources, wave W5b), bindings wave W6b.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createOrganization` |  | `POST /organizations` | create:organizations, create:organization_connections | resource-lifecycle | Organization | create |
| `createOrganizationClient` | EA | `POST /organizations/{id}/clients` | create:organization_clients | resource-lifecycle | OrganizationClient | create |
| `createOrganizationClientGrants` |  | `POST /organizations/{id}/client-grants` | create:organization_client_grants | resource-lifecycle | OrganizationClientGrant | create |
| `createOrganizationConnection` | EA | `POST /organizations/{id}/connections` | create:organization_connections | internal |  | EA successor of enabled_connections; Organization uses the GA enabled_connections endpoints until this is GA |
| `createOrganizationGroupRole` |  | `POST /organizations/{organization_id}/groups/{group_id}/roles` | create:organization_group_roles | binding | AssignOrganizationGroupRoles |  |
| `createOrganizationMemberRole` |  | `POST /organizations/{id}/members/{user_id}/roles` | create:organization_member_roles | binding | AssignOrganizationMemberRoles |  |
| `deleteClientGrantsByGrantId` |  | `DELETE /organizations/{id}/client-grants/{grant_id}` | delete:organization_client_grants | resource-lifecycle | OrganizationClientGrant | delete |
| `deleteDiscoveryDomainsByDiscoveryDomainId` |  | `DELETE /organizations/{id}/discovery-domains/{discovery_domain_id}` | delete:organization_discovery_domains | resource-lifecycle | OrganizationDiscoveryDomain | delete |
| `deleteEnabledConnectionsByConnectionId` |  | `DELETE /organizations/{id}/enabled_connections/{connectionId}` | delete:organization_connections | resource-lifecycle | Organization | remove an enabled connection |
| `deleteInvitationsByInvitationId` |  | `DELETE /organizations/{id}/invitations/{invitation_id}` | delete:organization_invitations | binding | DeleteOrganizationInvitation |  |
| `deleteMembers` |  | `DELETE /organizations/{id}/members` | delete:organization_members | binding | RemoveOrganizationMembers |  |
| `deleteOrganization` |  | `DELETE /organizations/{id}` | delete:organizations | resource-lifecycle | Organization | delete |
| `deleteOrganizationClients` | EA | `DELETE /organizations/{id}/clients` | delete:organization_clients | resource-lifecycle | OrganizationClient | delete |
| `deleteOrganizationConnection` | EA | `DELETE /organizations/{id}/connections/{connection_id}` | delete:organization_connections | internal |  | EA successor of enabled_connections (see createOrganizationConnection) |
| `deleteOrganizationGroupRoles` |  | `DELETE /organizations/{organization_id}/groups/{group_id}/roles` | delete:organization_group_roles | binding | RemoveOrganizationGroupRoles |  |
| `deleteOrganizationMemberRoles` |  | `DELETE /organizations/{id}/members/{user_id}/roles` | delete:organization_member_roles | binding | RemoveOrganizationMemberRoles |  |
| `getDiscoveryDomains` |  | `GET /organizations/{id}/discovery-domains` | read:organization_discovery_domains | resource-lifecycle | OrganizationDiscoveryDomain | list |
| `getDiscoveryDomainsByDiscoveryDomainId` |  | `GET /organizations/{id}/discovery-domains/{discovery_domain_id}` | read:organization_discovery_domains | resource-lifecycle | OrganizationDiscoveryDomain | read |
| `getEnabledConnections` |  | `GET /organizations/{id}/enabled_connections` | read:organization_connections | resource-lifecycle | Organization | observe enabled connections |
| `getEnabledConnectionsByConnectionId` |  | `GET /organizations/{id}/enabled_connections/{connectionId}` | read:organization_connections | resource-lifecycle | Organization | read one enabled connection |
| `getInvitations` |  | `GET /organizations/{id}/invitations` | read:organization_invitations | binding | ListOrganizationInvitations |  |
| `getInvitationsByInvitationId` |  | `GET /organizations/{id}/invitations/{invitation_id}` | read:organization_invitations | binding | GetOrganizationInvitation |  |
| `getNameByDiscoveryDomain` |  | `GET /organizations/{id}/discovery-domains/name/{discovery_domain}` | read:organization_discovery_domains | resource-lifecycle | OrganizationDiscoveryDomain | observe by domain (adoption, create race) |
| `getNameByName` |  | `GET /organizations/name/{name}` | read:organizations | resource-lifecycle | Organization, GetOrganizationByName | observe by name (adoption, create race) |
| `getOrganization` |  | `GET /organizations/{id}` | read:organizations, read:organizations_summary | resource-lifecycle | Organization, GetOrganization | read |
| `getOrganizationClient` | EA | `GET /organizations/{id}/clients/{client_id}` | read:organization_clients | resource-lifecycle | OrganizationClient | read |
| `getOrganizationClientGrants` |  | `GET /organizations/{id}/client-grants` | read:organization_client_grants | resource-lifecycle | OrganizationClientGrant | read / list |
| `getOrganizationClients` | EA | `GET /organizations/{id}/clients` | read:organization_clients | resource-lifecycle | OrganizationClient | list |
| `getOrganizationConnection` | EA | `GET /organizations/{id}/connections/{connection_id}` | read:organization_connections | internal |  | EA successor of enabled_connections (see createOrganizationConnection) |
| `getOrganizationConnections` | EA | `GET /organizations/{id}/connections` | read:organization_connections | internal |  | EA successor of enabled_connections (see createOrganizationConnection) |
| `getOrganizationGroupRoles` |  | `GET /organizations/{organization_id}/groups/{group_id}/roles` | read:organization_group_roles | binding | ListOrganizationGroupRoles |  |
| `getOrganizationGroups` |  | `GET /organizations/{organization_id}/groups` | read:organization_groups | binding | ListOrganizationGroups |  |
| `getOrganizationMemberEffectiveRoles` |  | `GET /organizations/{id}/members/{user_id}/effective-roles` | read:organization_member_effective_roles | binding | ListOrganizationMemberEffectiveRoles |  |
| `getOrganizationMemberRoles` |  | `GET /organizations/{id}/members/{user_id}/roles` | read:organization_member_roles | binding | ListOrganizationMemberRoles |  |
| `getOrganizationMemberRoleSourceGroups` |  | `GET /organizations/{id}/members/{user_id}/effective-roles/sources/groups` | read:organization_member_role_source_groups | binding | ListOrganizationMemberRoleSourceGroups |  |
| `getOrganizationMembers` |  | `GET /organizations/{id}/members` | read:organization_members | binding | ListOrganizationMembers |  |
| `getOrganizationRoleGroups` | EA | `GET /organizations/{organization_id}/roles/{role_id}/groups` | read:roles, read:organization_groups | binding | ListOrganizationRoleGroups |  |
| `getOrganizationRoleMembers` | EA | `GET /organizations/{id}/roles/{role_id}/members` | read:roles, read:organization_members | binding | ListOrganizationRoleMembers |  |
| `getOrganizations` |  | `GET /organizations` | read:organizations, read:organizations_summary | resource-lifecycle | Organization, ListOrganizations | list |
| `getSearch` | EA | `GET /organizations/search` | read:organizations, read:organizations_summary | internal |  | EA duplicate of getOrganizations with a search filter |
| `patchDiscoveryDomainsByDiscoveryDomainId` |  | `PATCH /organizations/{id}/discovery-domains/{discovery_domain_id}` | update:organization_discovery_domains | resource-lifecycle | OrganizationDiscoveryDomain | update / mark verified |
| `patchEnabledConnectionsByConnectionId` |  | `PATCH /organizations/{id}/enabled_connections/{connectionId}` | update:organization_connections | resource-lifecycle | Organization | sync an enabled connection's settings |
| `postDiscoveryDomains` |  | `POST /organizations/{id}/discovery-domains` | create:organization_discovery_domains | resource-lifecycle | OrganizationDiscoveryDomain | create |
| `postEnabledConnections` |  | `POST /organizations/{id}/enabled_connections` | create:organization_connections | resource-lifecycle | Organization | add an enabled connection |
| `postInvitations` |  | `POST /organizations/{id}/invitations` | create:organization_invitations | binding | CreateOrganizationInvitation |  |
| `postMembers` |  | `POST /organizations/{id}/members` | create:organization_members | binding | AddOrganizationMembers |  |
| `updateOrganization` |  | `PATCH /organizations/{id}` | update:organizations | resource-lifecycle | Organization | update |
| `updateOrganizationClient` | EA | `PATCH /organizations/{id}/clients/{client_id}` | update:organization_clients | resource-lifecycle | OrganizationClient | update |
| `updateOrganizationConnection` | EA | `PATCH /organizations/{id}/connections/{connection_id}` | update:organization_connections | internal |  | EA successor of enabled_connections (see createOrganizationConnection) |
<!-- operations:end -->
