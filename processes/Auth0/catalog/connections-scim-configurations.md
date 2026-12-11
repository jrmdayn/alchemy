# Auth0 catalog: SCIM configurations (tenant-wide list)

Management API tag `connections-scim-configurations`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

One operation that lists every connection's SCIM configuration. It is the `list` of `Auth0.ConnectionScimConfiguration` (catalogued in [connections.md](connections.md)).

## Resources

None. Every operation here is a binding or internal.

## Bindings

None.

## Event sources

None.

## Testability

yes (probe: answers 200 with an empty list).

## Priority

With ConnectionScimConfiguration (W5a).

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `getConnectionsScimConfigurations` |  | `GET /connections-scim-configurations` | read:scim_config | resource-lifecycle | ConnectionScimConfiguration | list |
<!-- operations:end -->
