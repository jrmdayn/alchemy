# Auth0 catalog: Workload identity issuers (Early Access)

Management API tag `workload-identity-issuers`. Distilled: `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A workload identity issuer is an external OIDC issuer (a cloud's metadata server, a CI system) that Auth0 trusts. A Client created with `client_authentication_methods.workload_federation: { issuer_id, rules }` then authenticates with that issuer's signed token instead of a client secret. This is the keyless path for bindings (README, "Bindings and identity").

## Resources

### Auth0.WorkloadIdentityIssuer

Kind: resource · Wave: — · Priority: P1 · Status: blocked: vendor approval (Early Access) — GET /workload-identity-issuers → 403 insufficient_scope 'Insufficient scope, expected any of: read:workload_identity_issuers'

- **Props:** `issuer`, `jwksUri`, `displayName?`, `mappings?`
- **Replacement:** `issuer` (checked in the wave)
- **Attributes:** `issuerId`, `issuer`, `jwksUri`, `mappings`
- **Lifecycle:** `createWorkloadIdentityIssuer` (create) · `deleteWorkloadIdentityIssuer` (delete) · `getWorkloadIdentityIssuer` (read) · `getWorkloadIdentityIssuers` (list) · `updateWorkloadIdentityIssuer` (update)
- **Ownership:** `displayName` carries the physical name
- **`list`:** `getWorkloadIdentityIssuers` by display name shape
- **nuke:** none of its own; once the federated path ships, Client declares `dependsOn: ["Auth0.WorkloadIdentityIssuer"]` so federated clients go first
- **Testability:** no — `GET /workload-identity-issuers` → 403 errorCode `insufficient_scope` "Insufficient scope, expected any of: read:workload_identity_issuers" (probe; the scope does not exist on the Management API until EA is enabled)

## Bindings

None.

## Event sources

None.

## Testability

Blocked: vendor approval (Early Access). Request: enable workload identity federation on the test tenant.

## Priority

P1 once enabled (it removes the per-host client secret).

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createWorkloadIdentityIssuer` | EA | `POST /workload-identity-issuers` | create:workload_identity_issuers | resource-lifecycle | WorkloadIdentityIssuer | create |
| `deleteWorkloadIdentityIssuer` | EA | `DELETE /workload-identity-issuers/{issuer_id}` | delete:workload_identity_issuers | resource-lifecycle | WorkloadIdentityIssuer | delete |
| `getWorkloadIdentityIssuer` | EA | `GET /workload-identity-issuers/{issuer_id}` | read:workload_identity_issuers | resource-lifecycle | WorkloadIdentityIssuer | read |
| `getWorkloadIdentityIssuers` | EA | `GET /workload-identity-issuers` | read:workload_identity_issuers | resource-lifecycle | WorkloadIdentityIssuer | list |
| `updateWorkloadIdentityIssuer` | EA | `PATCH /workload-identity-issuers/{issuer_id}` | update:workload_identity_issuers | resource-lifecycle | WorkloadIdentityIssuer | update |
<!-- operations:end -->
