# Auth0 catalog: Client profiles (Early Access)

Management API tag `client-profiles`. Distilled: `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A client profile governs dynamically registered CIMD clients matched by its `apply_policy`. At most one per tenant (409 on a second).

## Resources

### Auth0.ClientProfile

Kind: resource · Wave: W5b · Priority: P3 · Status: missing

- **Props:** `name`, `description?`, `clientConfiguration`, `applyPolicy`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `profileId` + props
- **Lifecycle:** `createClientProfile` (create) · `deleteClientProfile` (delete) · `getClientProfile` (read) · `getClientProfiles` (list / observe the single profile) · `updateClientProfile` (update)
- **Reconcile:** observe `getClientProfiles` (at most one); unowned when found without state; ensure create; sync update
- **Ownership:** single per tenant; no marker field
- **`list`:** returns the profile only when its name has the Alchemy shape
- **nuke:** none
- **Not found:** malformed id → 400 `invalid_uri` (format `client-profile-id`); 404 tag to probe with a real id
- **Testability:** limited — EA; `GET /client-profiles` answers 200; create to be probed

## Bindings

None.

## Event sources

None.

## Testability

EA, GET works.

## Priority

P3, wave W5b.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createClientProfile` | EA | `POST /client-profiles` | create:client_profiles | resource-lifecycle | ClientProfile | create |
| `deleteClientProfile` | EA | `DELETE /client-profiles/{id}` | delete:client_profiles | resource-lifecycle | ClientProfile | delete |
| `getClientProfile` | EA | `GET /client-profiles/{id}` | read:client_profiles | resource-lifecycle | ClientProfile | read |
| `getClientProfiles` | EA | `GET /client-profiles` | read:client_profiles | resource-lifecycle | ClientProfile | list / observe the single profile |
| `updateClientProfile` | EA | `PATCH /client-profiles/{id}` | update:client_profiles | resource-lifecycle | ClientProfile | update |
<!-- operations:end -->
