# Auth0 catalog: Agents (Early Access)

Management API tag `agents`. Distilled: `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Auth0 for AI Agents: an agent registration linked to a Client. Early Access.

## Resources

### Auth0.Agent

Kind: resource · Wave: — · Priority: P3 · Status: blocked: vendor approval (Early Access) — GET /agents → 403 insufficient_scope 'Insufficient scope, expected any of: read:agents' (the scope cannot be granted until EA is enabled)

- **Props:** `name`, `clientId?` (Client), `externalAgentId?`, `metadata?`
- **Replacement:** `clientId`, `externalAgentId` (create-only)
- **Attributes:** `agentId`, `name`, `clientId`
- **Lifecycle:** `createAgent` (create) · `deleteAgent` (delete) · `getAgent` (read) · `getAgents` (list) · `updateAgent` (update)
- **Ownership:** `metadata` markers (free-form object)
- **`list`:** `getAgents` filtered by markers
- **nuke:** `dependsOn: ["Auth0.Client"]`
- **Not found:** unknown until EA is enabled
- **Testability:** no — `GET /agents` → 403 `insufficient_scope` "Insufficient scope, expected any of: read:agents"; the scope cannot be granted to the test M2M app until Auth0 enables the feature

## Bindings

None.

## Event sources

None.

## Testability

Blocked: vendor approval (Early Access). Request: Auth0 support ticket to enable Agents (and the `*:agents` scopes) on `alchemy-test.eu.auth0.com`.

## Priority

P3.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createAgent` | EA | `POST /agents` | create:agents | resource-lifecycle | Agent | create |
| `deleteAgent` | EA | `DELETE /agents/{id}` | delete:agents | resource-lifecycle | Agent | delete |
| `getAgent` | EA | `GET /agents/{id}` | read:agents | resource-lifecycle | Agent | read |
| `getAgents` | EA | `GET /agents` | read:agents | resource-lifecycle | Agent | list |
| `updateAgent` | EA | `PATCH /agents/{id}` | update:agents | resource-lifecycle | Agent | update |
<!-- operations:end -->
