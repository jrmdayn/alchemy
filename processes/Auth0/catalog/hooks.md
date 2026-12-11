# Auth0 catalog: Hooks (deprecated)

Management API tag `hooks`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Hooks were the Webtask-based extensibility points that Actions replaced. The API is read-only on this tenant: `GET /hooks` → 403 errorCode `hooks_not_allowed` "Feature is deprecated to read-only." (probe). Every operation is `internal` (deprecated); `Auth0.Hook` is out of scope.

## Resources

None. Every operation here is a binding or internal.

## Bindings

None.

## Event sources

None.

## Testability

no (deprecated).

## Priority

Out of scope.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createHook` |  | `POST /hooks` | create:hooks | internal |  | deprecated: Hooks are read-only (GET /hooks -> 403 hooks_not_allowed "Feature is deprecated to read-only."); Actions replace them |
| `deleteHook` |  | `DELETE /hooks/{id}` | delete:hooks | internal |  | deprecated: Hooks are read-only (GET /hooks -> 403 hooks_not_allowed "Feature is deprecated to read-only."); Actions replace them |
| `deleteSecrets` |  | `DELETE /hooks/{id}/secrets` | delete:hooks | internal |  | deprecated: Hooks are read-only (GET /hooks -> 403 hooks_not_allowed "Feature is deprecated to read-only."); Actions replace them |
| `getHook` |  | `GET /hooks/{id}` | read:hooks | internal |  | deprecated: Hooks are read-only (GET /hooks -> 403 hooks_not_allowed "Feature is deprecated to read-only."); Actions replace them |
| `getHooks` |  | `GET /hooks` | read:hooks | internal |  | deprecated: Hooks are read-only (GET /hooks -> 403 hooks_not_allowed "Feature is deprecated to read-only."); Actions replace them |
| `getSecrets` |  | `GET /hooks/{id}/secrets` | read:hooks | internal |  | deprecated: Hooks are read-only (GET /hooks -> 403 hooks_not_allowed "Feature is deprecated to read-only."); Actions replace them |
| `patchSecrets` |  | `PATCH /hooks/{id}/secrets` | update:hooks | internal |  | deprecated: Hooks are read-only (GET /hooks -> 403 hooks_not_allowed "Feature is deprecated to read-only."); Actions replace them |
| `postSecrets` |  | `POST /hooks/{id}/secrets` | update:hooks | internal |  | deprecated: Hooks are read-only (GET /hooks -> 403 hooks_not_allowed "Feature is deprecated to read-only."); Actions replace them |
| `updateHook` |  | `PATCH /hooks/{id}` | update:hooks | internal |  | deprecated: Hooks are read-only (GET /hooks -> 403 hooks_not_allowed "Feature is deprecated to read-only."); Actions replace them |
<!-- operations:end -->
