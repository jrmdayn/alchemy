# Auth0 catalog: Resource servers (APIs)

Management API tag `resource-servers`. Distilled: `@distilled.cloud/auth0` (GA) and `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A resource server is an API that Auth0 issues access tokens for: its `identifier` is the token audience; it declares scopes (permissions), the signing algorithm, token lifetimes, RBAC and dialect. The tenant's own **Auth0 Management API** (`is_system: true`) is a resource server too: it is never listed, updated or deleted.

## Resources

### Auth0.ResourceServer

Kind: resource · Wave: W1 · Priority: P0 · Status: missing

- **Props:** `name?` (physical name), `identifier?` (audience URI; default `https://<physical name>`), `scopes?` (`{ value, description }[]`), `signingAlg?`, `signingSecret?` (`Redacted`), `allowOfflineAccess?`, `tokenLifetime?`, `tokenLifetimeForWeb?`, `skipConsentForVerifiableFirstPartyClients?`, `enforcePolicies?` (RBAC), `tokenDialect?`, `tokenEncryption?`, `consentPolicy?`, `authorizationDetails?`, `proofOfPossession?`, `subjectTypeAuthorization?`
- **Replacement:** `identifier` (create-only)
- **Attributes:** `resourceServerId`, `identifier`, `name`, `scopes`, `signingAlg`, `isSystem`
- **Lifecycle:** `createResourceServer` (create) · `deleteResourceServer` (delete) · `getResourceServer` (read (by id or identifier)) · `getResourceServers` (list) · `updateResourceServer` (update (scopes included))
- **Reconcile:** observe by id, else `getResourceServer` by identifier (the id path accepts the URL-encoded identifier, probe); ensure `createResourceServer` (409 → observe by identifier); sync `updateResourceServer` (scopes are a whole-array replace; distilled declares its success as 201: check the decoder in the wave)
- **Delete:** `deleteResourceServer`; missing is success; `is_system` is refused before any call
- **Ownership:** name prefix (no metadata field)
- **`list`:** `getResourceServers` (page) filtered by name shape, excluding `is_system: true`
- **nuke:** none of its own (ClientGrant declares `dependsOn: ["Auth0.ResourceServer"]`)
- **Not found:** 404 errorCode `inexistent_resource_server` (probe, by id and by identifier); patch `ResourceServerNotFound`
- **Testability:** yes

## Bindings

None.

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
| `createResourceServer` |  | `POST /resource-servers` | create:resource_servers | resource-lifecycle | ResourceServer | create |
| `deleteResourceServer` |  | `DELETE /resource-servers/{id}` | delete:resource_servers | resource-lifecycle | ResourceServer | delete |
| `getResourceServer` |  | `GET /resource-servers/{id}` | read:resource_servers | resource-lifecycle | ResourceServer | read (by id or identifier) |
| `getResourceServers` |  | `GET /resource-servers` | read:resource_servers | resource-lifecycle | ResourceServer | list |
| `getResourceServersSearch` | EA | `GET /resource-servers/search` | read:resource_servers | internal |  | EA duplicate of getResourceServers with a search filter |
| `updateResourceServer` |  | `PATCH /resource-servers/{id}` | update:resource_servers | resource-lifecycle | ResourceServer | update (scopes included) |
<!-- operations:end -->
