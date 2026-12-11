# Auth0 catalog: Client grants

Management API tag `client-grants`. Distilled: `@distilled.cloud/auth0` (GA) and `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A client grant authorizes a Client to request tokens for a ResourceServer (an API) with a set of scopes, through the client-credentials grant.

## Resources

### Auth0.ClientGrant

Kind: resource · Wave: W1 · Priority: P0 · Status: missing

- **Props:** `client` (Client or client id), `audience` (ResourceServer or identifier), `scope` (string[]), `organizationUsage?`, `allowAnyOrganization?`, `subjectType?` (`client` | `user`), `authorizationDetailsTypes?`, `allowAllScopes?`, `defaultFor?`
- **Replacement:** `client`, `audience`, `subjectType`, `defaultFor` (create-only)
- **Attributes:** `grantId`, `clientId`, `audience`, `scope`, `subjectType`, `isSystem`
- **Lifecycle:** `createClientGrant` (create) · `deleteClientGrant` (delete) · `getClientGrant` (read) · `getClientGrants` (list / observe by (client_id, audience)) · `updateClientGrant` (update)
- **Reconcile:** observe by id, else `getClientGrants?client_id=&audience=` (a pair is unique: create answers 409 on a duplicate); ensure `createClientGrant` (409 → re-observe); sync `updateClientGrant` against observed scopes
- **Delete:** `deleteClientGrant`; missing is success (spec declares no 404 on delete: verify)
- **Ownership:** no metadata: owned when its client is an Alchemy-owned Client (client_metadata markers) or its audience is an Alchemy-owned ResourceServer
- **`list`:** `getClientGrants` paged; keep grants whose client or audience is owned; always drop `is_system` grants and any grant of the credentials' own client
- **nuke:** `dependsOn: ["Auth0.Client", "Auth0.ResourceServer"]` (a grant is deleted before its client and API)
- **Not found:** `getClientGrant` → 404 errorCode `inexistent_client_grant` "The grant does not exist." (probe); patch `ClientGrantNotFound`
- **Testability:** yes, free plan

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
| `createClientGrant` |  | `POST /client-grants` | create:client_grants | resource-lifecycle | ClientGrant | create |
| `deleteClientGrant` |  | `DELETE /client-grants/{id}` | delete:client_grants | resource-lifecycle | ClientGrant | delete |
| `getClientGrant` |  | `GET /client-grants/{id}` | read:client_grants | resource-lifecycle | ClientGrant | read |
| `getClientGrantOrganizations` |  | `GET /client-grants/{id}/organizations` | read:organization_client_grants | internal |  | reverse lookup; OrganizationClientGrant reads the association from the organization side |
| `getClientGrants` |  | `GET /client-grants` | read:client_grants | resource-lifecycle | ClientGrant | list / observe by (client_id, audience) |
| `getClientGrantsSearch` | EA | `GET /client-grants/search` | read:client_grants | internal |  | EA duplicate of getClientGrants with a search filter |
| `updateClientGrant` |  | `PATCH /client-grants/{id}` | update:client_grants | resource-lifecycle | ClientGrant | update |
<!-- operations:end -->
