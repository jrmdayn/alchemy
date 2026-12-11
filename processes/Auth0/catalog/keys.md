# Auth0 catalog: Keys

Management API tag `keys`. Distilled: `@distilled.cloud/auth0` (GA) and `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Tenant key material: application signing keys (rotate/revoke), custom signing keys (bring your own JWKS), encryption keys (bring your own root key, Highly Regulated Identity), and Network ACL keys (EA, HTTP message signatures). The tenant's own signing and encryption keys are never resources: they exist from tenant creation and nuke must never touch them.

## Resources

### Auth0.CustomSigningKeySet

Kind: singleton · Wave: — · Priority: P3 · Status: blocked: vendor approval — GET /keys/custom-signing → 403 feature_not_enabled 'This feature is not enabled for this tenant.'

The custom signing keys JWKS used to sign tokens.

- **Props:** `keys` (JWK[])
- **Replacement:** none (every prop updates in place)
- **Attributes:** `keys`
- **Lifecycle:** `deleteCustomSigningKeys` (delete) · `getCustomSigningKeys` (read) · `putCustomSigningKeys` (create/update)
- **Delete:** `deleteCustomSigningKeys`
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Testability:** no — `GET /keys/custom-signing` → 403 `feature_not_enabled` "This feature is not enabled for this tenant." (probe)

### Auth0.EncryptionKey

Kind: resource · Wave: W5a · Priority: P3 · Status: missing

A customer-provided root key (BYOK): create a pre-activated key, fetch a wrapping key, import the wrapped key material.

- **Props:** `type` (`customer-provided-root-key`), `wrappedKey` (`Redacted`, produced by the user with the wrapping key)
- **Replacement:** `type`
- **Attributes:** `kid`, `type`, `state`, `parentKid`, `publicWrappingKey`
- **Lifecycle:** `deleteEncryptionKey` (delete) · `getEncryptionKey` (read) · `getEncryptionKeys` (list) · `postEncryption` (create (pre-activated, no key material)) · `postEncryptionKey` (import the wrapped key material) · `postEncryptionWrappingKey` (fetch the wrapping key)
- **Reconcile:** `postEncryption` → `postEncryptionWrappingKey` → `postEncryptionKey`; the import is two-phase, so the resource exposes the wrapping key as an attribute and imports when `wrappedKey` is set
- **Delete:** `deleteEncryptionKey`
- **Ownership:** kid in state only
- **`list`:** returns `[]`: the tenant's own keys (probe: 2 keys, `tenant-master-key` …) must never be listed
- **nuke:** `nuke: { skip: true }`
- **Not found:** 404 errorCode `inexistent_encryption_key` "The key does not exist." (probe); patch `EncryptionKeyNotFound`
- **Testability:** limited — rewrites the tenant key hierarchy: gate behind `AUTH0_TEST_BYOK=1`; plan-gated (Enterprise HRI), run during the trial if at all

### Auth0.NetworkAclKey

Kind: resource · Wave: — · Priority: P3 · Status: blocked: payment (Enterprise) + Early Access — GET /keys/network-acls → 403 insufficient_entitlement 'Please upgrade your subscription to enable Network ACL Management.'

Early Access: a key used to verify HTTP Message Signatures in Network ACL rules.

- **Props:** `name`, `alg`, `value`
- **Replacement:** every prop
- **Attributes:** `keyId`
- **Lifecycle:** `createKeysNetworkAcls` (create) · `deleteKeysNetworkAcls` (delete) · `getAllKeysNetworkAcls` (list) · `getKeysNetworkAcls` (read)
- **Ownership:** name prefix
- **`list`:** `getAllKeysNetworkAcls` by name shape
- **nuke:** none of its own (`NetworkAcl` declares `dependsOn: ["Auth0.NetworkAclKey"]`, so ACLs go first)
- **Testability:** no — 403 `insufficient_entitlement` "Please upgrade your subscription to enable Network ACL Management." (probe)

## Bindings

Signing key reads, rotation and revocation, and the encryption-key rekey, are operational actions a scheduled runtime runs. `GetSigningKey` → 404 errorCode `inexistent_tenant_key` for a missing kid (probe).
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.GetSigningKey` | `getSigningKey` | tenant | read:signing_keys | missing |
| `Auth0.ListSigningKeys` | `getSigningKeys` | tenant | read:signing_keys | missing |
| `Auth0.RekeyEncryptionKeys` | `postEncryptionRekey` | tenant | create:encryption_keys, update:encryption_keys | missing |
| `Auth0.RotateSigningKey` | `postSigningKeys` | tenant | create:signing_keys, update:signing_keys | missing |
| `Auth0.RevokeSigningKey` | `putSigningKeys` | tenant | update:signing_keys | missing |

## Event sources

None.

## Testability

Signing key bindings: yes (rotation is safe on a test tenant; revocation only of the previous key). Custom signing keys and Network ACL keys: blocked. Encryption keys: gated.

## Priority

P3, wave W5a/W6c.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createKeysNetworkAcls` | EA | `POST /keys/network-acls` | create:network_acl_keys | resource-lifecycle | NetworkAclKey | create |
| `deleteCustomSigningKeys` |  | `DELETE /keys/custom-signing` | delete:custom_signing_keys | resource-lifecycle | CustomSigningKeySet | delete |
| `deleteEncryptionKey` |  | `DELETE /keys/encryption/{kid}` | delete:encryption_keys | resource-lifecycle | EncryptionKey | delete |
| `deleteKeysNetworkAcls` | EA | `DELETE /keys/network-acls/{id}` | delete:network_acl_keys | resource-lifecycle | NetworkAclKey | delete |
| `getAllKeysNetworkAcls` | EA | `GET /keys/network-acls` | read:network_acl_keys | resource-lifecycle | NetworkAclKey | list |
| `getCustomSigningKeys` |  | `GET /keys/custom-signing` | read:custom_signing_keys | resource-lifecycle | CustomSigningKeySet | read |
| `getEncryptionKey` |  | `GET /keys/encryption/{kid}` | read:encryption_keys | resource-lifecycle | EncryptionKey | read |
| `getEncryptionKeys` |  | `GET /keys/encryption` | read:encryption_keys | resource-lifecycle | EncryptionKey | list |
| `getKeysNetworkAcls` | EA | `GET /keys/network-acls/{id}` | read:network_acl_keys | resource-lifecycle | NetworkAclKey | read |
| `getSigningKey` |  | `GET /keys/signing/{kid}` | read:signing_keys | binding | GetSigningKey |  |
| `getSigningKeys` |  | `GET /keys/signing` | read:signing_keys | binding | ListSigningKeys |  |
| `postEncryption` |  | `POST /keys/encryption` | create:encryption_keys | resource-lifecycle | EncryptionKey | create (pre-activated, no key material) |
| `postEncryptionKey` |  | `POST /keys/encryption/{kid}` | update:encryption_keys | resource-lifecycle | EncryptionKey | import the wrapped key material |
| `postEncryptionRekey` |  | `POST /keys/encryption/rekey` | create:encryption_keys, update:encryption_keys | binding | RekeyEncryptionKeys |  |
| `postEncryptionWrappingKey` |  | `POST /keys/encryption/{kid}/wrapping-key` | create:encryption_keys | resource-lifecycle | EncryptionKey | fetch the wrapping key |
| `postSigningKeys` |  | `POST /keys/signing/rotate` | create:signing_keys, update:signing_keys | binding | RotateSigningKey |  |
| `putCustomSigningKeys` |  | `PUT /keys/custom-signing` | create:custom_signing_keys, update:custom_signing_keys | resource-lifecycle | CustomSigningKeySet | create/update |
| `putSigningKeys` |  | `PUT /keys/signing/{kid}/revoke` | update:signing_keys | binding | RevokeSigningKey |  |
<!-- operations:end -->
