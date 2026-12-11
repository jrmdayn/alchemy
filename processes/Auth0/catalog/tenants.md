# Auth0 catalog: Tenant settings

Management API tag `tenants`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

The tenant's settings: friendly name, picture, support email and URL, allowed logout URLs, session lifetimes, default audience and directory, error page, enabled locales, flags, sandbox (Node) version, device flow, MTLS, session cookie mode, OIDC logout, PAR, and more.

## Resources

### Auth0.Tenant

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

- **Props:** every writable field of `PATCH /tenants/settings` (a partial: only the fields the user sets are managed)
- **Replacement:** none (every prop updates in place)
- **Attributes:** the managed fields as observed
- **Lifecycle:** `patchSettings` (update/restore) · `tenantSettingsRoute` (read/capture)
- **Reconcile:** `tenantSettingsRoute` (capture the managed fields on first reconcile) → `patchSettings` with the delta
- **Delete:** `patchSettings` with the captured values of the managed fields only (fields the stack never set are untouched)
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes — set `friendlyName` and `sessionLifetime`, verify out-of-band, destroy and verify the captured values came back; label `auth0:tenant`

## Bindings

None.

## Event sources

None.

## Testability

yes.

## Priority

P1, wave W4.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `patchSettings` |  | `PATCH /tenants/settings` | update:tenant_settings | resource-lifecycle | Tenant | update/restore |
| `tenantSettingsRoute` |  | `GET /tenants/settings` | read:tenant_settings | resource-lifecycle | Tenant | read/capture |
<!-- operations:end -->
