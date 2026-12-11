# Auth0 catalog: Rate limit policies (Early Access)

Management API tag `rate-limit-policies`. Distilled: `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Per-consumer rate limits on Auth0 endpoints (for example limit one client's calls to the Authentication API).

## Resources

### Auth0.RateLimitPolicy

Kind: resource · Wave: W5b · Priority: P3 · Status: missing

- **Props:** `resource`, `consumer`, `consumerSelector`, `configuration`
- **Replacement:** `resource`, `consumer`, `consumerSelector` (create-only)
- **Attributes:** `policyId`, props
- **Lifecycle:** `createRateLimitPolicy` (create) · `deleteRateLimitPolicy` (delete) · `getRateLimitPolicies` (list) · `getRateLimitPolicy` (read) · `updateRateLimitPolicy` (update)
- **Ownership:** no name or metadata: ownership by state id only, `list` returns the policies whose `consumerSelector` targets an owned client
- **`list`:** `getRateLimitPolicies` filtered by owned consumers
- **nuke:** `dependsOn: ["Auth0.Client"]` when it targets a client
- **Not found:** a malformed id → 400 "invalid ID format" (probe); probe a real deleted id in the wave
- **Testability:** limited — EA: `GET /rate-limit-policies` answers 200 (probe); probe the create in the wave, else blocked (vendor approval)

## Bindings

None.

## Event sources

None.

## Testability

limited (EA).

## Priority

P3, wave W5b.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createRateLimitPolicy` | EA | `POST /rate-limit-policies` | create:rate_limit_policies | resource-lifecycle | RateLimitPolicy | create |
| `deleteRateLimitPolicy` | EA | `DELETE /rate-limit-policies/{id}` | delete:rate_limit_policies | resource-lifecycle | RateLimitPolicy | delete |
| `getRateLimitPolicies` | EA | `GET /rate-limit-policies` | read:rate_limit_policies | resource-lifecycle | RateLimitPolicy | list |
| `getRateLimitPolicy` | EA | `GET /rate-limit-policies/{id}` | read:rate_limit_policies | resource-lifecycle | RateLimitPolicy | read |
| `updateRateLimitPolicy` | EA | `PATCH /rate-limit-policies/{id}` | update:rate_limit_policies | resource-lifecycle | RateLimitPolicy | update |
<!-- operations:end -->
