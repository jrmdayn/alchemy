# Auth0 catalog: Actions

Management API tag `actions`. Distilled: `@distilled.cloud/auth0` (GA) and `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Actions are Auth0's code runtime: Node.js functions Auth0 runs inside its own flows (login, M2M token exchange, sign-up, password change, phone/email delivery). This is the provider's **runtime** (skill step 5): `Auth0.Action` ships an effectful form and an async form. Action modules (EA) are shared code that Actions import.

### Runtime design <!-- api-prose -->

- **Triggers** (live from `GET /actions/triggers`, current versions): trigger-bound `post-login` v3, `credentials-exchange` v2, `pre-user-registration` v2, `post-user-registration` v2, `post-change-password` v2, `send-phone-message` v2, `password-reset-post-challenge` v1, `custom-phone-provider` v1, `custom-email-provider` v1; entity-bound `custom-token-exchange` v1 (bound by `TokenExchangeProfile.action_id`), `event-stream` v1 (an `EventStream` action destination), `password-hash-migration` v1 (a database `Connection`), `mcp-tool` v1. Runtimes `node22` (default) and `node18-actions`. An Action targets exactly one trigger (`supported_triggers` has `maxItems: 1`).
- **Async form:** `Auth0.Action("AddClaims", { main: "./src/add-claims.ts", trigger: "credentials-exchange", env: { API_URL: api.url, KEY: Config.redacted("KEY") } })`. Alchemy bundles the file to CommonJS (Actions export `exports.onExecute<Trigger>`). `env` becomes Action **secrets** (`event.secrets.X`, strings); `Auth0.InferEnv<typeof AddClaims>` types them.
- **Effectful form:** `class AddClaims extends Auth0.Action<AddClaims>()("AddClaims", { main: import.meta.url, trigger: "credentials-exchange" }, Effect.gen(function* () { const roles = yield* Auth0.ListRoles(); return { onExecuteCredentialsExchange: (event, api) => Effect... } }))`. The generated bootstrap exports `exports.onExecuteCredentialsExchange = async (event, api) => runtime.runPromise(handler(event, api))`; the layer stack is built once per Action instance (module scope is reused across executions) and each execution gets a fresh `Scope`.
- **Size:** Auth0 limits an Action's code size (documented around 100 KB; verify in the wave) and installs npm `dependencies` itself. The effectful bundle marks `effect` (and `@distilled.cloud/*`) external and declares them as Action dependencies, so the uploaded code stays the user's program; the limit does **not** rule out the effectful form. Action modules (EA) are capped at 64 KiB (`maxLength: 65536`).
- **Execution limit:** Actions are request-scoped (a hard timeout of about 20 s per execution, verify) — no long-running work, no durable steps.
- **HostBinding contract:** `{ env?: Record<string, string | Redacted> }` mapped onto Action secrets. Actions issue no platform identity token, so a binding hosted in an Action takes the key path (an M2M client's secret as an Action secret), see README "Bindings and identity".
- **Trigger binding (event source):** a trigger-bound Action adds itself to its trigger's binding list (`getBindings` + `patchBindings`, read-modify-write of the whole ordered list, appended last; other bindings keep their order). `patchBindings` replaces the whole list, so concurrent Actions on one trigger race: the provider serializes per trigger with an in-process lock keyed by trigger id and re-reads before writing. Delete unbinds first, then deletes (Auth0 refuses to delete a bound Action).
- **Tests:** drive both forms through the `credentials-exchange` trigger: request an M2M token for a test Client and assert the custom claim the Action added. No end-user login is needed.

## Resources

### Auth0.Action

Kind: runtime · Wave: W2 · Priority: P0 · Status: missing

- **Props:** `name?` (physical name), `trigger` (`{ id, version? }`, default current version), `main`, `runtime?` (`node22`), `dependencies?` (npm name@version), `env?` → secrets, `modules?` (EA ActionModule references), `bind?` (default `true` for trigger-bound triggers)
- **Replacement:** `trigger.id` (an Action cannot move to another trigger family; verify whether `supported_triggers` PATCH accepts a version bump in place)
- **Attributes:** `actionId`, `name`, `trigger`, `deployedVersionId`, `deployedVersionNumber`, `status`, `runtime`, `codeHash`
- **Lifecycle:** `deleteAction` (delete) · `getAction` (read) · `getActions` (list) · `getActionVersion` (read the deployed version) · `getActionVersions` (find the deployed version) · `getBindings` (observe the trigger's bindings) · `patchAction` (update) · `patchBindings` (add/remove itself in the trigger's bindings) · `postAction` (create) · `postDeployAction` (deploy)
- **Reconcile:** observe by id (cached in output) or by name (`getActions?actionName=`); ensure `postAction`; sync code/dependencies/secrets/runtime with `patchAction` when the code hash or secrets changed; deploy with `postDeployAction` and wait until the deployed version is `built`; sync the trigger binding
- **Delete:** unbind from the trigger, then `deleteAction`; a missing Action is success
- **Ownership:** no metadata field: the physical name (`<app>-<id>-<stage>-<suffix>`) is the marker; never touch actions with `installed_integration_id` (marketplace integrations)
- **`list`:** `getActions` paged, filtered to names with the Alchemy physical-name shape and not installed integrations
- **nuke:** `dependsOn: ["Auth0.ActionModule"]` (Actions go before the modules they import); `TokenExchangeProfile` and `EventStream` declare `dependsOn: ["Auth0.Action"]` so they go before it
- **Not found:** `getAction` → 404 with message "Tenant does not exist." (no errorCode; probe); patch `ActionNotFound` on getAction, getActionVersions, patchAction, deleteAction, postDeployAction
- **Testability:** yes — both forms on credentials-exchange; free plan

### Auth0.ActionModule

Kind: resource · Wave: W2 · Priority: P2 · Status: missing

Early Access: reusable code imported by Actions. `GET /actions/modules` answers 200 on the test tenant.

- **Props:** `name`, `code` (≤ 64 KiB), `dependencies?`, `secrets?`, `apiVersion?`
- **Replacement:** `name`, `apiVersion` (create-only)
- **Attributes:** `moduleId`, `name`, `latestVersionId`, `publishedVersionNumber`
- **Lifecycle:** `createActionModule` (create) · `createActionModuleVersion` (publish a version) · `deleteActionModule` (delete) · `getActionModule` (read) · `getActionModuleActions` (delete pre-check: actions still using the module) · `getActionModules` (list) · `getActionModuleVersion` (read the published version) · `getActionModuleVersions` (find the published version) · `updateActionModule` (update)
- **Reconcile:** observe by id/name; ensure `createActionModule`; sync with `updateActionModule`; publish with `createActionModuleVersion` when the draft differs from the published version
- **Delete:** refuse while `getActionModuleActions` lists users (typed dependency error, retried by the engine after Actions delete); then `deleteActionModule`
- **Ownership:** name prefix
- **`list`:** `getActionModules` filtered by name shape
- **nuke:** none of its own; `Action` declares `dependsOn: ["Auth0.ActionModule"]`, so modules delete after the Actions that import them
- **Not found:** 404 "Tenant does not exist." (probe on a nil UUID); patch `ActionModuleNotFound`
- **Testability:** limited — EA: create unverified; probe once, skipIf-gate on the typed entitlement tag if refused

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.GetActionExecution` | `getExecution` | tenant | read:actions | missing |

## Event sources

- **Action trigger binding** (`Auth0.Action` with a trigger-bound trigger): the event source of the runtime. Its index row covers every trigger-bound trigger; entity-bound triggers are wired by the entity (TokenExchangeProfile, EventStream, Connection).

## Testability

Actions: yes, free plan. Action modules: EA, GET works; create to be probed.

## Priority

P0 (the runtime). Wave W2, after the W1 foundation (the tests need a Client + ClientGrant to fire credentials-exchange).

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createActionModule` | EA | `POST /actions/modules` | create:actions | resource-lifecycle | ActionModule | create |
| `createActionModuleRollback` | EA | `POST /actions/modules/{id}/rollback` | update:actions | internal |  | rolls back to an earlier module version: an operator action |
| `createActionModuleVersion` | EA | `POST /actions/modules/{id}/versions` | update:actions | resource-lifecycle | ActionModule | publish a version |
| `deleteAction` |  | `DELETE /actions/actions/{id}` | delete:actions | resource-lifecycle | Action | delete |
| `deleteActionModule` | EA | `DELETE /actions/modules/{id}` | delete:actions | resource-lifecycle | ActionModule | delete |
| `getAction` |  | `GET /actions/actions/{id}` | read:actions | resource-lifecycle | Action | read |
| `getActionModule` | EA | `GET /actions/modules/{id}` | read:actions | resource-lifecycle | ActionModule | read |
| `getActionModuleActions` | EA | `GET /actions/modules/{id}/actions` | read:actions | resource-lifecycle | ActionModule | delete pre-check: actions still using the module |
| `getActionModules` | EA | `GET /actions/modules` | read:actions | resource-lifecycle | ActionModule | list |
| `getActionModuleVersion` | EA | `GET /actions/modules/{id}/versions/{versionId}` | read:actions | resource-lifecycle | ActionModule | read the published version |
| `getActionModuleVersions` | EA | `GET /actions/modules/{id}/versions` | read:actions | resource-lifecycle | ActionModule | find the published version |
| `getActions` |  | `GET /actions/actions` | read:actions | resource-lifecycle | Action | list |
| `getActionVersion` |  | `GET /actions/actions/{actionId}/versions/{id}` | read:actions | resource-lifecycle | Action | read the deployed version |
| `getActionVersions` |  | `GET /actions/actions/{actionId}/versions` | read:actions | resource-lifecycle | Action | find the deployed version |
| `getBindings` |  | `GET /actions/triggers/{triggerId}/bindings` | read:actions | resource-lifecycle | Action | observe the trigger's bindings |
| `getExecution` |  | `GET /actions/executions/{id}` | read:actions | binding | GetActionExecution |  |
| `getTriggers` |  | `GET /actions/triggers` | read:actions | internal |  | static catalog of trigger ids and versions; Action validates its trigger against a constant list |
| `patchAction` |  | `PATCH /actions/actions/{id}` | update:actions | resource-lifecycle | Action | update |
| `patchBindings` |  | `PATCH /actions/triggers/{triggerId}/bindings` | update:actions | resource-lifecycle | Action | add/remove itself in the trigger's bindings |
| `postAction` |  | `POST /actions/actions` | create:actions | resource-lifecycle | Action | create |
| `postDeployAction` |  | `POST /actions/actions/{id}/deploy` | create:actions | resource-lifecycle | Action | deploy |
| `postDeployDraftVersion` |  | `POST /actions/actions/{actionId}/versions/{id}/deploy` | create:actions | internal |  | rolls back to an earlier version: an operator action; redeploying the stack deploys the declared code |
| `postTestAction` |  | `POST /actions/actions/{id}/test` | create:actions | internal |  | dashboard test console (runs code with a sample payload); the Action's live test fires the real trigger |
| `updateActionModule` | EA | `PATCH /actions/modules/{id}` | update:actions | resource-lifecycle | ActionModule | update |
<!-- operations:end -->
