# Auth0 catalog: Portals (Early Access)

Management API tag `portals`. Distilled: `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A portal is a hosted page (for example a customer self-service admin page) with a slug, navigation, pages and custom code, served on the tenant's domain for one client.

## Resources

### Auth0.Portal

Kind: resource · Wave: — · Priority: P3 · Status: blocked: vendor approval (Early Access) — GET /portals → 403 feature_not_enabled 'This feature is not enabled for this tenant.'

- **Props:** `slug`, `name`, `client`, `navigation?`, `pages?`, `customCode?`
- **Replacement:** `slug` (checked in the wave)
- **Attributes:** `portalId`, `slug`, `name`
- **Lifecycle:** `createPortal` (create) · `deletePortal` (delete) · `getPortal` (read) · `listPortals` (list) · `updatePortal` (update)
- **Ownership:** name prefix
- **`list`:** `listPortals` by name shape
- **nuke:** `dependsOn: ["Auth0.Client"]`
- **Testability:** no — `GET /portals` → 403 errorCode `feature_not_enabled` "This feature is not enabled for this tenant." (probe)

## Bindings

None.

## Event sources

None.

## Testability

Blocked: vendor approval (Early Access). Request: enable Portals on the test tenant.

## Priority

P3.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createPortal` | EA | `POST /portals` | create:portals | resource-lifecycle | Portal | create |
| `deletePortal` | EA | `DELETE /portals/{id}` | delete:portals | resource-lifecycle | Portal | delete |
| `getPortal` | EA | `GET /portals/{id}` | read:portals | resource-lifecycle | Portal | read |
| `listPortals` | EA | `GET /portals` | read:portals | resource-lifecycle | Portal | list |
| `updatePortal` | EA | `PATCH /portals/{id}` | update:portals | resource-lifecycle | Portal | update |
<!-- operations:end -->
