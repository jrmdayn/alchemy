# Auth0 catalog: Connection profiles

Management API tag `connection-profiles`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A connection profile is a reusable template for enterprise connections created through self-service SSO (connection name prefix, enabled features, connection config, strategy overrides).

## Resources

### Auth0.ConnectionProfile

Kind: resource · Wave: W5b · Priority: P3 · Status: missing

- **Props:** `name`, `organization?`, `connectionNamePrefixTemplate?`, `enabledFeatures?`, `connectionConfig?`, `strategyOverrides?`, `provisioning?`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `profileId` + props
- **Lifecycle:** `createConnectionProfile` (create) · `deleteConnectionProfile` (delete) · `getConnectionProfile` (read) · `getConnectionProfiles` (list) · `updateConnectionProfile` (update)
- **Ownership:** name prefix
- **`list`:** `getConnectionProfiles` filtered by name shape
- **nuke:** `dependsOn: []`
- **Not found:** 404 "Connection profile not found." (probe, real-format id; malformed → 400 `invalid_uri`); patch `ConnectionProfileNotFound`
- **Testability:** yes — `GET /connection-profiles` answers 200; one template exists

## Bindings

None.

## Event sources

None.

## Testability

yes.

## Priority

P3, wave W5b.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createConnectionProfile` |  | `POST /connection-profiles` | create:connection_profiles | resource-lifecycle | ConnectionProfile | create |
| `deleteConnectionProfile` |  | `DELETE /connection-profiles/{id}` | delete:connection_profiles | resource-lifecycle | ConnectionProfile | delete |
| `getConnectionProfile` |  | `GET /connection-profiles/{id}` | read:connection_profiles | resource-lifecycle | ConnectionProfile | read |
| `getConnectionProfiles` |  | `GET /connection-profiles` | read:connection_profiles | resource-lifecycle | ConnectionProfile | list |
| `getConnectionProfileTemplate` |  | `GET /connection-profiles/templates/{id}` | read:connection_profiles | internal |  | read-only catalog of templates; users copy a template's values into ConnectionProfile props |
| `getConnectionProfileTemplates` |  | `GET /connection-profiles/templates` | read:connection_profiles | internal |  | read-only catalog of templates |
| `updateConnectionProfile` |  | `PATCH /connection-profiles/{id}` | update:connection_profiles | resource-lifecycle | ConnectionProfile | update |
<!-- operations:end -->
