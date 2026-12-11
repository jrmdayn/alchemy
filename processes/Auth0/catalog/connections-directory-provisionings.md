# Auth0 catalog: Directory provisionings (tenant-wide list)

Management API tag `connections-directory-provisionings`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

One operation that lists every connection's directory provisioning configuration. It is the `list` of `Auth0.ConnectionDirectoryProvisioning` (catalogued in [connections.md](connections.md)).

## Resources

None. Every operation here is a binding or internal.

## Bindings

None.

## Event sources

None.

## Testability

yes (probe: answers 200 with an empty list).

## Priority

With ConnectionDirectoryProvisioning (W5a).

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `getConnectionsDirectoryProvisionings` |  | `GET /connections-directory-provisionings` | read:directory_provisionings | resource-lifecycle | ConnectionDirectoryProvisioning | list |
<!-- operations:end -->
