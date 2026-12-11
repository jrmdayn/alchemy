# Auth0 catalog: Token exchange profiles (Custom Token Exchange)

Management API tag `token-exchange-profiles`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A token exchange profile lets a client trade an external token (a `subject_token_type` URI) for Auth0 tokens; a `custom-token-exchange` Action validates the external token. The Action is entity-bound: the profile references it.

## Resources

### Auth0.TokenExchangeProfile

Kind: resource · Wave: W5a · Priority: P2 · Status: missing

- **Props:** `name?` (physical name), `subjectTokenType` (a URI the client sends), `action` (an `Auth0.Action` on the `custom-token-exchange` trigger), `type` (`custom_authentication`)
- **Replacement:** `action`, `type` (create-only)
- **Attributes:** `profileId`, `name`, `subjectTokenType`, `actionId`, `type`
- **Lifecycle:** `createTokenExchangeProfile` (create) · `deleteTokenExchangeProfile` (delete) · `getTokenExchangeProfile` (read) · `getTokenExchangeProfiles` (list) · `updateTokenExchangeProfile` (update)
- **Ownership:** name prefix
- **`list`:** `getTokenExchangeProfiles` by name shape
- **nuke:** `dependsOn: ["Auth0.Action"]`
- **Not found:** 404 "Token exchange profile not found." (probe); patch `TokenExchangeProfileNotFound`
- **Testability:** yes — Custom Token Exchange is plan-gated (Enterprise): run during the trial, with a deployed Action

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
| `createTokenExchangeProfile` |  | `POST /token-exchange-profiles` | create:token_exchange_profiles | resource-lifecycle | TokenExchangeProfile | create |
| `deleteTokenExchangeProfile` |  | `DELETE /token-exchange-profiles/{id}` | delete:token_exchange_profiles | resource-lifecycle | TokenExchangeProfile | delete |
| `getTokenExchangeProfile` |  | `GET /token-exchange-profiles/{id}` | read:token_exchange_profiles | resource-lifecycle | TokenExchangeProfile | read |
| `getTokenExchangeProfiles` |  | `GET /token-exchange-profiles` | read:token_exchange_profiles | resource-lifecycle | TokenExchangeProfile | list |
| `updateTokenExchangeProfile` |  | `PATCH /token-exchange-profiles/{id}` | update:token_exchange_profiles | resource-lifecycle | TokenExchangeProfile | update |
<!-- operations:end -->
