# Auth0 catalog: Anomaly detection (blocked IPs)

Management API tag `anomaly`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

IP addresses blocked by brute-force protection. End-user data (which IPs are blocked right now): bindings only.

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.UnblockIp` | `deleteIpsById` | tenant | delete:anomaly_blocks | missing |
| `Auth0.GetBlockedIp` | `getIpsById` | tenant | read:anomaly_blocks | missing |

## Event sources

None.

## Testability

yes for the bindings (an unblocked IP answers 404 on `getIpsById`, verify); no resource.

## Priority

P3, wave W6c.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `deleteIpsById` |  | `DELETE /anomaly/blocks/ips/{id}` | delete:anomaly_blocks | binding | UnblockIp |  |
| `getIpsById` |  | `GET /anomaly/blocks/ips/{id}` | read:anomaly_blocks | binding | GetBlockedIp |  |
<!-- operations:end -->
