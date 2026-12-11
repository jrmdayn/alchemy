# Auth0 catalog: Rules (deprecated)

Management API tag `rules`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Rules reached end of life (Auth0 deprecated Rules and Hooks in favour of Actions). Every operation is `internal` (deprecated) and `Auth0.Rule` / `Auth0.RulesConfig` are out of scope. `GET /rules` still answers 200 (probe), so a tenant can hold legacy rules; Alchemy does not manage them.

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
| `createRule` |  | `POST /rules` | create:rules | internal |  | deprecated: Rules reached end of life (Auth0 deprecated Rules and Hooks for Actions; EOL 18 Nov 2026); Actions replace them |
| `deleteRule` |  | `DELETE /rules/{id}` | delete:rules | internal |  | deprecated: Rules reached end of life (Auth0 deprecated Rules and Hooks for Actions; EOL 18 Nov 2026); Actions replace them |
| `getRule` |  | `GET /rules/{id}` | read:rules | internal |  | deprecated: Rules reached end of life (Auth0 deprecated Rules and Hooks for Actions; EOL 18 Nov 2026); Actions replace them |
| `getRules` |  | `GET /rules` | read:rules | internal |  | deprecated: Rules reached end of life (Auth0 deprecated Rules and Hooks for Actions; EOL 18 Nov 2026); Actions replace them |
| `updateRule` |  | `PATCH /rules/{id}` | update:rules | internal |  | deprecated: Rules reached end of life (Auth0 deprecated Rules and Hooks for Actions; EOL 18 Nov 2026); Actions replace them |
<!-- operations:end -->
