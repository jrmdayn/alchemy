# Auth0 catalog: Rules configs (deprecated)

Management API tag `rules-configs`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Rules configs are the key-value secrets Rules read. Rules reached end of life (Auth0 deprecated Rules and Hooks in favour of Actions). Every operation is `internal` (deprecated) and `Auth0.Rule` / `Auth0.RulesConfig` are out of scope. `GET /rules` still answers 200 (probe), so a tenant can hold legacy rules; Alchemy does not manage them.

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
| `deleteRulesConfig` |  | `DELETE /rules-configs/{key}` | delete:rules_configs | internal |  | deprecated: Rules reached end of life (Auth0 deprecated Rules and Hooks for Actions; EOL 18 Nov 2026); Actions replace them |
| `getRulesConfigs` |  | `GET /rules-configs` | read:rules_configs | internal |  | deprecated: Rules reached end of life (Auth0 deprecated Rules and Hooks for Actions; EOL 18 Nov 2026); Actions replace them |
| `putRulesConfig` |  | `PUT /rules-configs/{key}` | update:rules_configs | internal |  | deprecated: Rules reached end of life (Auth0 deprecated Rules and Hooks for Actions; EOL 18 Nov 2026); Actions replace them |
<!-- operations:end -->
