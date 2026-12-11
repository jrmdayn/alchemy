# Auth0 catalog: Supplemental signals (Early Access)

Management API tag `supplemental-signals`. Distilled: `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Whether Auth0 consumes Akamai bot and threat signals in its risk decisions.

## Resources

### Auth0.SupplementalSignalConfig

Kind: singleton · Wave: W4 · Priority: P3 · Status: missing

- **Props:** `akamaiEnabled`
- **Replacement:** none (every prop updates in place)
- **Attributes:** same
- **Lifecycle:** `getSupplementalSignals` (read/capture) · `updateSupplementalSignals` (update/restore)
- **Delete:** restore the value captured on first reconcile (the pre-stack value), never a guessed default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** limited — EA: `GET` answers 200 (probe); turning it on without Akamai in front of the custom domain is harmless; label `auth0:tenant`

## Bindings

None.

## Event sources

None.

## Testability

limited (EA).

## Priority

P3, wave W4.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `getSupplementalSignals` | EA | `GET /supplemental-signals` | read:attack_protection | resource-lifecycle | SupplementalSignalConfig | read/capture |
| `updateSupplementalSignals` | EA | `PATCH /supplemental-signals` | update:attack_protection | resource-lifecycle | SupplementalSignalConfig | update/restore |
<!-- operations:end -->
