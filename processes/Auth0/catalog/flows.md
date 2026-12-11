# Auth0 catalog: Flows

Management API tag `flows`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Flows are no-code sequences of actions (HTTP calls, user updates, emails…) that Forms run. Vault connections store the credentials flow actions use (Slack, Stripe, HTTP bearer, …). Executions are per-run records.

## Resources

### Auth0.Flow

Kind: resource · Wave: W5b · Priority: P2 · Status: missing

- **Props:** `name?` (physical name), `actions` (node list)
- **Replacement:** none (every prop updates in place)
- **Attributes:** `flowId`, `name`
- **Lifecycle:** `createFlow` (create) · `deleteFlow` (delete) · `getFlow` (read) · `getFlows` (list) · `updateFlow` (update)
- **Ownership:** name prefix
- **`list`:** `getFlows` by name shape
- **nuke:** `dependsOn: ["Auth0.FlowVaultConnection"]`; Form declares `dependsOn: ["Auth0.Flow"]`
- **Not found:** 404 "Flow not found" (probe, real-format id `af_` + 22; malformed → 400 "The provided input does not satisfy the expected schema"); patch `FlowNotFound`
- **Testability:** yes

### Auth0.FlowVaultConnection

Kind: resource · Wave: W5b · Priority: P2 · Status: missing

- **Props:** `name`, `appId` (e.g. `HTTP`, `SLACK`), `setup` (credentials, write-only `Redacted`)
- **Replacement:** `appId`
- **Attributes:** `connectionId`, `name`, `appId`, `ready`, `fingerprint`
- **Lifecycle:** `createFlowsVaultConnection` (create) · `deleteFlowsVaultConnection` (delete) · `getFlowsVaultConnection` (read) · `getFlowsVaultConnections` (list) · `updateFlowsVaultConnection` (update)
- **Ownership:** name prefix
- **`list`:** `getFlowsVaultConnections` by name shape
- **nuke:** none of its own
- **Not found:** 404 "Connection not found" (probe); patch `FlowVaultConnectionNotFound`
- **Testability:** yes with an `HTTP` bearer app

## Bindings

Execution records of flows, read and deleted from a runtime.
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.DeleteFlowExecution` | `deleteFlowsExecution` | Flow | delete:flows_executions | missing |
| `Auth0.GetFlowExecution` | `getFlowsExecution` | Flow | read:flows_executions | missing |
| `Auth0.ListFlowExecutions` | `getFlowsExecutions` | Flow | read:flows_executions | missing |

## Event sources

None.

## Testability

yes.

## Priority

P2, wave W5b.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createFlow` |  | `POST /flows` | create:flows | resource-lifecycle | Flow | create |
| `createFlowsVaultConnection` |  | `POST /flows/vault/connections` | create:flows_vault_connections | resource-lifecycle | FlowVaultConnection | create |
| `deleteFlow` |  | `DELETE /flows/{id}` | delete:flows | resource-lifecycle | Flow | delete |
| `deleteFlowsExecution` |  | `DELETE /flows/{flow_id}/executions/{execution_id}` | delete:flows_executions | binding | DeleteFlowExecution |  |
| `deleteFlowsVaultConnection` |  | `DELETE /flows/vault/connections/{id}` | delete:flows_vault_connections | resource-lifecycle | FlowVaultConnection | delete |
| `getFlow` |  | `GET /flows/{id}` | read:flows | resource-lifecycle | Flow | read |
| `getFlows` |  | `GET /flows` | read:flows | resource-lifecycle | Flow | list |
| `getFlowsExecution` |  | `GET /flows/{flow_id}/executions/{execution_id}` | read:flows_executions | binding | GetFlowExecution |  |
| `getFlowsExecutions` |  | `GET /flows/{flow_id}/executions` | read:flows_executions | binding | ListFlowExecutions |  |
| `getFlowsVaultConnection` |  | `GET /flows/vault/connections/{id}` | read:flows_vault_connections | resource-lifecycle | FlowVaultConnection | read |
| `getFlowsVaultConnections` |  | `GET /flows/vault/connections` | read:flows_vault_connections | resource-lifecycle | FlowVaultConnection | list |
| `updateFlow` |  | `PATCH /flows/{id}` | update:flows | resource-lifecycle | Flow | update |
| `updateFlowsVaultConnection` |  | `PATCH /flows/vault/connections/{id}` | update:flows_vault_connections | resource-lifecycle | FlowVaultConnection | update |
<!-- operations:end -->
