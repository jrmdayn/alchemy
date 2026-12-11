# Auth0 catalog: Network ACLs

Management API tag `network-acls`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Tenant access control lists: allow, block, log or redirect requests by IP, ASN, country, JA3/JA4 fingerprint or user agent, with a priority.

## Resources

### Auth0.NetworkAcl

Kind: resource · Wave: W5a · Priority: P2 · Status: missing

- **Props:** `description`, `active`, `priority?`, `rule` (`action` + `match`/`not_match` + `scope`)
- **Replacement:** none (every prop updates in place)
- **Attributes:** `aclId`, `description`, `active`, `priority`, `rule`
- **Lifecycle:** `createNetworkAcl` (create) · `deleteNetworkAcl` (delete) · `getNetworkAcl` (read) · `getNetworkAcls` (list) · `putNetworkAcl` (update (full replace when the rule shape changes)) · `updateNetworkAcl` (update (partial))
- **Reconcile:** observe by id; ensure `createNetworkAcl`; sync `updateNetworkAcl` (partial) or `putNetworkAcl` (whole rule when the match shape changes)
- **Delete:** `deleteNetworkAcl`
- **Ownership:** no name or metadata: the physical name is used as `description` prefix (documented in JSDoc; the description is the only free-text field)
- **`list`:** `getNetworkAcls` filtered by description prefix
- **nuke:** `dependsOn: ["Auth0.NetworkAclKey"]` (a rule can reference a signature key)
- **Not found:** 404 "NetworkACL with this ID was not found" (probe, real-format id `acl_` + 22; malformed → 400 `invalid_uri`); patch `NetworkAclNotFound`
- **Testability:** yes — `GET /network-acls` answers 200 on the trial; Enterprise feature: run during the trial; use a `log` action on a documentation IP range so no traffic is blocked

## Bindings

None.

## Event sources

None.

## Testability

yes during the trial.

## Priority

P2, wave W5a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createNetworkAcl` |  | `POST /network-acls` | create:network_acls | resource-lifecycle | NetworkAcl | create |
| `deleteNetworkAcl` |  | `DELETE /network-acls/{id}` | delete:network_acls | resource-lifecycle | NetworkAcl | delete |
| `getNetworkAcl` |  | `GET /network-acls/{id}` | read:network_acls | resource-lifecycle | NetworkAcl | read |
| `getNetworkAcls` |  | `GET /network-acls` | read:network_acls | resource-lifecycle | NetworkAcl | list |
| `putNetworkAcl` |  | `PUT /network-acls/{id}` | update:network_acls | resource-lifecycle | NetworkAcl | update (full replace when the rule shape changes) |
| `updateNetworkAcl` |  | `PATCH /network-acls/{id}` | update:network_acls | resource-lifecycle | NetworkAcl | update (partial) |
<!-- operations:end -->
