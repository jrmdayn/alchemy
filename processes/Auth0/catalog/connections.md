# Auth0 catalog: Connections

Management API tag `connections`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A connection is a source of users: the Auth0 database, a social provider (Google, GitHub…), an enterprise IdP (SAML, OIDC, Okta, Azure AD, Google Workspace), or passwordless (email, SMS). It also carries SCIM inbound provisioning, directory provisioning (Google Workspace/Okta sync), and signing/encryption keys.

## Resources

### Auth0.Connection

Kind: resource · Wave: W1 · Priority: P0 · Status: missing

- **Props:** `name?` (physical name, `^[a-zA-Z0-9](-?[a-zA-Z0-9])*$`, ≤ 128), `strategy`, `displayName`, `options` (strategy-specific; secrets such as `client_secret` are write-only `Redacted`), `enabledClients` (Client[]), `isDomainConnection`, `showAsButton`, `realms`, `metadata` (≤ 7 user keys), `authentication`, `connectedAccounts`
- **Replacement:** `name`, `strategy` (create-only)
- **Attributes:** `connectionId`, `name`, `strategy`, `realms`, `enabledClients`
- **Lifecycle:** `createConnection` (create) · `deleteConnection` (delete) · `getConnection` (read) · `getConnectionClients` (observe enabled clients) · `getConnections` (list / observe by name) · `patchClients` (sync enabled clients) · `updateConnection` (update)
- **Reconcile:** observe by id, else by name (`getConnections?name=`); ensure `createConnection` (409 → re-observe); sync `updateConnection`; sync enabled clients with `getConnectionClients` → `patchClients` (only the delta: `{ client_id, status }` items)
- **Delete:** `deleteConnection` (202 when user deletion is queued); a recently deleted name may be unavailable for a while (spec note) — wait-until-gone on `getConnection`
- **Ownership:** `metadata` markers (10 keys, values ≤ 255)
- **`list`:** `getConnections` paged with `metadata`; keep marked connections. The default `Username-Password-Authentication` and `google-oauth2` connections carry no markers and are never listed
- **nuke:** none of its own; its children (SCIM configuration and tokens, directory provisioning) declare `dependsOn: ["Auth0.Connection"]`
- **Not found:** `getConnection` → 404 errorCode `inexistent_connection` "The connection does not exist" (probe); patch `ConnectionNotFound`
- **Testability:** yes with `auth0` (database) and a social strategy with dummy keys; enterprise strategies need IdP metadata fixtures

### Auth0.ConnectionScimConfiguration

Kind: resource · Wave: W5a · Priority: P2 · Status: missing

Inbound SCIM provisioning on an enterprise connection.

- **Props:** `connection`, `userIdAttribute?`, `mapping?` (default from `getDefaultMapping`)
- **Replacement:** `connection`
- **Attributes:** `connectionId`, `tenantName`, `userIdAttribute`, `mapping`
- **Lifecycle:** `deleteScimConfiguration` (delete) · `getDefaultMapping` (default mapping when none is given) · `getScimConfiguration` (read) · `patchScimConfiguration` (update) · `postScimConfiguration` (create) · `getConnectionsScimConfigurations` (list)
- **Delete:** `deleteScimConfiguration`
- **Ownership:** inherits the Connection's markers
- **`list`:** `getConnectionsScimConfigurations` filtered to owned connections
- **nuke:** `dependsOn: ["Auth0.Connection"]`
- **Not found:** missing connection → 404 `inexistent_connection` (probe); missing configuration: probe
- **Testability:** limited — needs an enterprise connection (samlp with fixture metadata); plan-gated, run during the trial

### Auth0.ConnectionScimToken

Kind: resource · Wave: W5a · Priority: P2 · Status: missing

A bearer token the IdP uses to call the SCIM endpoint. The token value is returned once.

- **Props:** `connection`, `scopes?`, `tokenLifetime?`
- **Replacement:** every prop (existence-only)
- **Attributes:** `tokenId`, `token` (`Redacted`), `scopes`, `validUntil`
- **Lifecycle:** `deleteTokensByTokenId` (delete) · `getScimTokens` (read / list) · `postScimToken` (create)
- **Delete:** `deleteTokensByTokenId`
- **Ownership:** inherits the Connection
- **`list`:** per owned connection `getScimTokens`
- **nuke:** `dependsOn: ["Auth0.ConnectionScimConfiguration", "Auth0.Connection"]`
- **Testability:** limited — with ConnectionScimConfiguration

### Auth0.ConnectionDirectoryProvisioning

Kind: resource · Wave: W5a · Priority: P3 · Status: missing

Directory sync (users and groups) for Google Workspace / Okta connections, plus the set of groups to synchronize.

- **Props:** `connection`, `mapping?`, `synchronizeAutomatically?`, `synchronizeGroups?`, `synchronizedGroups?` (group ids)
- **Replacement:** `connection`
- **Attributes:** `connectionId`, `mapping`, `synchronizeAutomatically`, `synchronizedGroups`
- **Lifecycle:** `deleteDirectoryProvisioning` (delete) · `deleteSynchronizedGroups` (clear synchronized groups) · `getDirectoryProvisioning` (read) · `getDirectoryProvisioningDefaultMapping` (default mapping when none is given) · `getSynchronizedGroups` (observe synchronized groups) · `patchDirectoryProvisioning` (update) · `postDirectoryProvisioning` (create) · `postSynchronizedGroups` (add synchronized groups) · `putSynchronizedGroups` (replace synchronized groups) · `getConnectionsDirectoryProvisionings` (list)
- **Reconcile:** ensure `postDirectoryProvisioning`; sync `patchDirectoryProvisioning`; sync groups with `putSynchronizedGroups` (whole set) after reading `getSynchronizedGroups`
- **Delete:** `deleteSynchronizedGroups` then `deleteDirectoryProvisioning`
- **Ownership:** inherits the Connection
- **`list`:** `getConnectionsDirectoryProvisionings` filtered to owned connections
- **nuke:** `dependsOn: ["Auth0.Connection"]`
- **Testability:** limited — needs a Google Workspace or Okta connection with a real directory; skipIf-gate (`AUTH0_TEST_DIRECTORY=1`)

### Auth0.ConnectionKey

Kind: resource · Wave: W5b · Priority: P3 · Status: missing

Signing or encryption keys provisioned on an okta/oidc/samlp connection before switching it to Private Key JWT or encrypted ID tokens.

- **Props:** `connection`, `keyUse?` (`signing` | `encryption`), `signingAlg?`, `encryptionAlg?`
- **Replacement:** every prop
- **Attributes:** `kid`, `cert`, `pkcs`, `algorithm`, `keyUse`, `current`
- **Lifecycle:** `getKeys` (read) · `postKeys` (create)
- **Reconcile:** observe `getKeys`; when no key of that use exists, `postKeys` (409 → re-observe)
- **Delete:** no delete API: forget the state (documented); rotation is the `RotateConnectionKey` binding
- **Ownership:** inherits the Connection
- **`list`:** returns `[]`
- **Testability:** limited — needs an oidc/samlp connection

## Bindings

`GetConnectionStatus` checks an AD/LDAP connector from a runtime; `RotateConnectionKey` rotates a connection's keys; `SyncDirectoryProvisioning` starts a directory sync now; `DeleteConnectionUserByEmail` deletes a database user by email.
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.DeleteConnectionUserByEmail` | `deleteUsersByEmail` | Connection | delete:users | missing |
| `Auth0.GetConnectionStatus` | `getStatus` | Connection | read:connections | missing |
| `Auth0.RotateConnectionKey` | `postRotate` | Connection | create:connections_keys, update:connections_keys | missing |
| `Auth0.SyncDirectoryProvisioning` | `postSynchronizations` | ConnectionDirectoryProvisioning | create:directory_provisionings | missing |

## Event sources

None.

## Testability

Connection: yes. SCIM: plan-gated, during the trial. Directory provisioning: needs a real Google Workspace/Okta directory (gated).

## Priority

P0 (Connection), wave W1. The rest W5a/W5b.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createConnection` |  | `POST /connections` | create:connections | resource-lifecycle | Connection | create |
| `deleteConnection` |  | `DELETE /connections/{id}` | delete:connections | resource-lifecycle | Connection | delete |
| `deleteDirectoryProvisioning` |  | `DELETE /connections/{id}/directory-provisioning` | delete:directory_provisionings | resource-lifecycle | ConnectionDirectoryProvisioning | delete |
| `deleteScimConfiguration` |  | `DELETE /connections/{id}/scim-configuration` | delete:scim_config | resource-lifecycle | ConnectionScimConfiguration | delete |
| `deleteSynchronizedGroups` |  | `DELETE /connections/{id}/directory-provisioning/synchronized-groups` | update:directory_provisionings | resource-lifecycle | ConnectionDirectoryProvisioning | clear synchronized groups |
| `deleteTokensByTokenId` |  | `DELETE /connections/{id}/scim-configuration/tokens/{tokenId}` | delete:scim_token | resource-lifecycle | ConnectionScimToken | delete |
| `deleteUsersByEmail` |  | `DELETE /connections/{id}/users` | delete:users | binding | DeleteConnectionUserByEmail |  |
| `getConnection` |  | `GET /connections/{id}` | read:connections | resource-lifecycle | Connection | read |
| `getConnectionClients` |  | `GET /connections/{id}/clients` | read:connections | resource-lifecycle | Connection | observe enabled clients |
| `getConnections` |  | `GET /connections` | read:connections | resource-lifecycle | Connection | list / observe by name |
| `getDefaultMapping` |  | `GET /connections/{id}/scim-configuration/default-mapping` | read:scim_config | resource-lifecycle | ConnectionScimConfiguration | default mapping when none is given |
| `getDirectoryProvisioning` |  | `GET /connections/{id}/directory-provisioning` | read:directory_provisionings | resource-lifecycle | ConnectionDirectoryProvisioning | read |
| `getDirectoryProvisioningDefaultMapping` |  | `GET /connections/{id}/directory-provisioning/default-mapping` | read:directory_provisionings | resource-lifecycle | ConnectionDirectoryProvisioning | default mapping when none is given |
| `getKeys` |  | `GET /connections/{id}/keys` | read:connections_keys | resource-lifecycle | ConnectionKey | read |
| `getScimConfiguration` |  | `GET /connections/{id}/scim-configuration` | read:scim_config | resource-lifecycle | ConnectionScimConfiguration | read |
| `getScimTokens` |  | `GET /connections/{id}/scim-configuration/tokens` | read:scim_token | resource-lifecycle | ConnectionScimToken | read / list |
| `getStatus` |  | `GET /connections/{id}/status` | read:connections | binding | GetConnectionStatus |  |
| `getSynchronizedGroups` |  | `GET /connections/{id}/directory-provisioning/synchronized-groups` | read:directory_provisionings | resource-lifecycle | ConnectionDirectoryProvisioning | observe synchronized groups |
| `patchClients` |  | `PATCH /connections/{id}/clients` | update:connections | resource-lifecycle | Connection | sync enabled clients |
| `patchDirectoryProvisioning` |  | `PATCH /connections/{id}/directory-provisioning` | update:directory_provisionings | resource-lifecycle | ConnectionDirectoryProvisioning | update |
| `patchScimConfiguration` |  | `PATCH /connections/{id}/scim-configuration` | update:scim_config | resource-lifecycle | ConnectionScimConfiguration | update |
| `postDirectoryProvisioning` |  | `POST /connections/{id}/directory-provisioning` | create:directory_provisionings | resource-lifecycle | ConnectionDirectoryProvisioning | create |
| `postKeys` |  | `POST /connections/{id}/keys` | create:connections_keys | resource-lifecycle | ConnectionKey | create |
| `postRotate` |  | `POST /connections/{id}/keys/rotate` | create:connections_keys, update:connections_keys | binding | RotateConnectionKey |  |
| `postScimConfiguration` |  | `POST /connections/{id}/scim-configuration` | create:scim_config | resource-lifecycle | ConnectionScimConfiguration | create |
| `postScimToken` |  | `POST /connections/{id}/scim-configuration/tokens` | create:scim_token | resource-lifecycle | ConnectionScimToken | create |
| `postSynchronizations` |  | `POST /connections/{id}/directory-provisioning/synchronizations` | create:directory_provisionings | binding | SyncDirectoryProvisioning |  |
| `postSynchronizedGroups` |  | `POST /connections/{id}/directory-provisioning/synchronized-groups` | update:directory_provisionings | resource-lifecycle | ConnectionDirectoryProvisioning | add synchronized groups |
| `putSynchronizedGroups` |  | `PUT /connections/{id}/directory-provisioning/synchronized-groups` | update:directory_provisionings | resource-lifecycle | ConnectionDirectoryProvisioning | replace synchronized groups |
| `updateConnection` |  | `PATCH /connections/{id}` | update:connections | resource-lifecycle | Connection | update |
<!-- operations:end -->
