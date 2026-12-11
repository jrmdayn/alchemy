# Auth0 catalog: Clients (applications)

Management API tag `clients`. Distilled: `@distilled.cloud/auth0` (GA) and `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A Client is an Auth0 application: SPA, regular web app, native app, Machine to Machine, or the client a ResourceServer owns. It also holds credentials for Private Key JWT / mTLS, and CIMD clients registered from a metadata document URL.

## Resources

### Auth0.Client

Kind: resource · Wave: W1 · Priority: P0 · Status: missing

- **Props:** `name?` (physical name), `description`, `appType` (`spa` | `regular_web` | `native` | `non_interactive` | …), `callbacks`, `allowedLogoutUrls`, `webOrigins`, `allowedOrigins`, `grantTypes`, `tokenEndpointAuthMethod`, `clientAuthenticationMethods`, `jwtConfiguration`, `refreshToken`, `organizationUsage`, `organizationRequireBehavior`, `isFirstParty`, `oidcConformant`, `crossOriginAuthentication`, `initiateLoginUri`, `addons`, `mobile`, `nativeSocialLogin`, `clientMetadata` (≤ 7 user keys), `resourceServerIdentifier` …
- **Replacement:** `resourceServerIdentifier` (create-only), `clientAuthenticationMethods.workload_federation` ("can only be set when the client is created")
- **Attributes:** `clientId`, `clientSecret` (`Redacted`, only for confidential clients; never logged), `name`, `appType`, `domain` (tenant domain, for SDK config), `signingKeys` (public certs)
- **Lifecycle:** `createClient` (create) · `deleteClient` (delete (also CimdClient)) · `getClient` (read (also CimdClient)) · `getClients` (list) · `updateClient` (update)
- **Reconcile:** observe by `clientId` (`getClient`); ensure `createClient`; sync `updateClient` with the diff against observed fields; `client_metadata` = user keys + Alchemy markers (diffTags-style: remove stale user keys by setting them to null)
- **Delete:** `deleteClient`; missing is success (spec declares no 404 on delete: verify)
- **Ownership:** `client_metadata` markers `alchemy::stack`, `alchemy::stage`, `alchemy::id` (keys may contain `:`; 10 keys max, values ≤ 255 chars, so users keep 7)
- **`list`:** `getClients` paged (`fields` incl. `client_metadata`), keep clients with all three markers; never `global: true` ("All Applications"), "Default App", or the credentials' own `client_id`
- **nuke:** none of its own; ClientGrant, ClientCredential, Agent and OrganizationClient declare `dependsOn: ["Auth0.Client"]` so they go first
- **Not found:** `getClient` → 404 errorCode `inexistent_client` "The client does not exist" (probe); patch `ClientNotFound` on getClient, updateClient, deleteClient, getCredentials*, postRotateSecret
- **Testability:** yes, free plan

### Auth0.ClientCredential

Kind: resource · Wave: W5b · Priority: P2 · Status: missing

A public key or certificate registered on a Client for Private Key JWT (`public_key`) or mTLS (`cert_subject_dn`, `x509_cert`).

- **Props:** `client`, `credentialType`, `name?`, `pem?`, `alg?`, `subjectDn?`, `parseExpiryFromCert?`, `expiresAt?`, `kid?`
- **Replacement:** everything except `expiresAt`
- **Attributes:** `credentialId`, `kid`, `thumbprint`, `expiresAt`
- **Lifecycle:** `deleteCredentialsByCredentialId` (delete) · `getCredentials` (list / observe) · `getCredentialsByCredentialId` (read) · `patchCredentialsByCredentialId` (update expires_at) · `postCredentials` (create)
- **Delete:** `deleteCredentialsByCredentialId`; missing is success
- **Ownership:** inherits the Client's ownership
- **`list`:** for each owned Client, `getCredentials`
- **nuke:** `dependsOn: ["Auth0.Client"]`
- **Not found:** missing client → 404 `inexistent_client` (probe); missing credential: probe
- **Testability:** yes — PEM fixtures generated once and checked in

### Auth0.CimdClient

Kind: resource · Wave: W5b · Priority: P3 · Status: missing

A Client registered from a Client ID Metadata Document URL (`external_client_id`); the register call is an idempotent upsert keyed by that URL.

- **Props:** `metadataUrl` (`external_client_id`)
- **Replacement:** `metadataUrl`
- **Attributes:** `clientId`, `externalClientId`, mapped client fields
- **Lifecycle:** `createClientsCimdRegister` (create/update (idempotent register by metadata URL))
- **Reconcile:** `createClientsCimdRegister` (200 updated / 201 created); then set `client_metadata` markers with `updateClient` (verify that CIMD clients accept it)
- **Delete:** `deleteClient`
- **Ownership:** `client_metadata` markers if accepted, else the metadata URL
- **`list`:** `getClients?external_client_id=` per owned URL; same guards as Client
- **Not found:** as Client
- **Testability:** limited — needs `Tenant.clientIdMetadataDocumentSupported: true` (false on the test tenant) and an HTTPS metadata document (serve it from a Worker in the test)

## Bindings

`RotateClientSecret` rotates a confidential Client's secret from a runtime (scheduled rotation). The new secret comes back `Redacted`.
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.RotateClientSecret` | `postRotateSecret` | Client | update:client_keys | missing |

## Event sources

None.

## Testability

Client, ClientCredential: yes. CimdClient: limited (tenant flag + metadata host).

## Priority

P0 (Client), wave W1. ClientCredential, CimdClient: W5b.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createClient` |  | `POST /clients` | create:clients | resource-lifecycle | Client | create |
| `createClientsCimdPreview` |  | `POST /clients/cimd/preview` | read:clients | internal |  | validation preview; CimdClient's register call validates the same document |
| `createClientsCimdRegister` |  | `POST /clients/cimd/register` | create:clients, update:clients | resource-lifecycle | CimdClient | create/update (idempotent register by metadata URL) |
| `deleteClient` |  | `DELETE /clients/{id}` | delete:clients | resource-lifecycle | Client | delete (also CimdClient) |
| `deleteCredentialsByCredentialId` |  | `DELETE /clients/{client_id}/credentials/{credential_id}` | delete:client_credentials | resource-lifecycle | ClientCredential | delete |
| `getClient` |  | `GET /clients/{id}` | read:clients, read:client_keys, read:client_credentials, read:client_summary | resource-lifecycle | Client | read (also CimdClient) |
| `getClientConnections` |  | `GET /clients/{id}/connections` | read:connections, read:clients, read:client_summary | internal |  | reverse view of Connection.enabledClients; Connection reads getConnectionClients |
| `getClients` |  | `GET /clients` | read:clients, read:client_keys, read:client_credentials, read:client_summary | resource-lifecycle | Client | list |
| `getClientsSearch` | EA | `GET /clients/search` | read:clients, read:client_summary | internal |  | EA duplicate of getClients with a search filter |
| `getCredentials` |  | `GET /clients/{client_id}/credentials` | read:client_credentials | resource-lifecycle | ClientCredential | list / observe |
| `getCredentialsByCredentialId` |  | `GET /clients/{client_id}/credentials/{credential_id}` | read:client_credentials | resource-lifecycle | ClientCredential | read |
| `patchCredentialsByCredentialId` |  | `PATCH /clients/{client_id}/credentials/{credential_id}` | update:client_credentials | resource-lifecycle | ClientCredential | update expires_at |
| `postCredentials` |  | `POST /clients/{client_id}/credentials` | create:client_credentials | resource-lifecycle | ClientCredential | create |
| `postRotateSecret` |  | `POST /clients/{id}/rotate-secret` | update:client_keys | binding | RotateClientSecret |  |
| `updateClient` |  | `PATCH /clients/{id}` | update:clients, update:client_keys, update:client_credentials, update:client_token_vault_privileged_access | resource-lifecycle | Client | update |
<!-- operations:end -->
