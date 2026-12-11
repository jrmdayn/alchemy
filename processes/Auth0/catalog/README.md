# Auth0 catalog: cross-cutting decisions

This directory is the order book for `@alchemy.run/auth0`. One file per Management API tag (`<area>.md`, 53 files) describes its resources, bindings, event sources, testability and priority, and ends with a generated table of **every** operation of the tag and its category. [INDEX.md](INDEX.md) has one row per deliverable with its status and wave. [operations.json](operations.json) is the machine-readable source of both; `scripts/audit-auth0-service.ts` checks it against distilled and regenerates the tables:

```sh
node scripts/audit-auth0-service.ts           # report; exit 1 on unclassified, stale or drift
node scripts/audit-auth0-service.ts --write   # regenerate the operation tables and INDEX rows
node scripts/audit-auth0-service.ts --json    # machine-readable report
```

This file records the decisions that apply to every area.

## Sources and counts

- Distilled: `submodules/distilled/packages/auth0/src/services/auth0.ts` (GA, **404** operations) and `src/unstable-services/auth0.ts` (Early Access, **91** operations, the spec's `x-release-lifecycle: "EA"`). Total **495**. The brief said 493 (402 + 91): the GA module has 404 today.
- The OpenAPI spec mirror (`specs/spec-mirror-auth0/specs/openapi.json`) has 53 tags. An operation's area is its first tag (`get_clients_search` also carries `api`).
- Every operation has one category:

| Category | Count | Meaning |
| --- | --- | --- |
| resource-lifecycle | 310 | read, list, create, update, delete or a sync step of a resource |
| binding | 130 | a runtime operation, exposed as a `Binding.Service` |
| event-source | 1 | `subscribeEvents` (Server-Sent Events) |
| internal | 54 | not exposed, with a reason (deprecated, duplicate, EA successor, catalog read) |

- A resource's read operation can also be useful at runtime (`getOrganization`). It is counted once, as resource-lifecycle. A binding over the same operation can be added later without a new classification.

## Ownership markers

`list` must return only what Alchemy created, so `nuke` never deletes a user's objects.

1. **Metadata markers** where the object has a metadata map: `alchemy::stack`, `alchemy::stage`, `alchemy::id` (from `createInternalTags`). Auth0 accepts `:` in keys (probe: no client or connection carries metadata today).
   - `Client.client_metadata`: 10 keys, values ≤ 255 chars, so users keep 7 keys.
   - `Connection.metadata`: 10 keys, so users keep 7.
   - `Organization.metadata`: 25 keys, but keys must match `^[a-zA-Z0-9]\w*$` (400 "Metadata keys not matching regex…" on `alchemy::stack`, 2026-12-11), so organizations use `alchemy_stack`, `alchemy_stage`, `alchemy_id` (`organizationMetadataKeys` in `Ownership.ts`). A PATCH replaces the whole map and rejects `null` values.
   - `CustomDomain.domain_metadata`: 10 keys.
   - `Agent.metadata` (EA).
   A user key removed from props is removed from the object (set to `null`), with `diffTags` against the observed metadata.
2. **Name prefix** where there is no metadata (ResourceServer, Role, Action, LogStream, EventStream, Form, Flow, TokenExchangeProfile, SelfServiceProfile, …): the physical name from `createPhysicalName` (`${app}-${id}-${stage}-<16 base32>`), and `list` keeps only names of that shape. NetworkAcl has no name: its `description` starts with the physical name.
3. **Inherited** for sub-resources (ClientGrant, ClientCredential, OrganizationDiscoveryDomain, ConnectionScimToken, …): `list` walks the owned parents only.
4. **Keyed singletons** (EmailTemplate by template name, PromptCustomText by prompt and language): no ownership, they are singletons (below).

`read` returns `Unowned(attrs)` when an object exists at the identity but has no markers (or no name of our shape), so the engine refuses to take it over without `--adopt`.

## Tenant singletons

Tenant settings, branding, prompts, attack protection, Guardian settings, the email provider and the other `kind: singleton` rows always exist (or are configured at most once per tenant).

- **Capture and restore.** On its first reconcile the provider reads the current value of every field the user manages and stores it in its attributes (`captured`). `delete` writes the captured values back. Fields the stack never set are never written.
- **No `list`**: it returns `[]`, and the type declares `nuke: { singleton: true }`. Nuke never resets tenant settings.
- **Tests** take the exclusive label `{ exclusive: "auth0:tenant" }`, because every test in the run shares the one tenant. A test sets non-default values, verifies them out of band through distilled, destroys, and verifies that the captured values came back.
- **Created-once singletons** (EmailProvider, BrandingTheme, PhoneProvider): `read` of one that exists without our state returns `Unowned`; `delete` deletes it only when the stack created it, and restores the captured settings otherwise.

## Safety: what list and nuke never touch

The test tenant holds the objects the test harness needs. A bug in a `list` filter must not delete them. Each guard is a filter in `list` (so `nuke` never sees the object) and a refusal in `delete` (so a wrong state file cannot delete it).

| Object | On the test tenant (probe) | Guard |
| --- | --- | --- |
| The tests' M2M app ("Alchemy Test", `non_interactive`) | the client of the `testing` profile | `list` keeps only clients with all three markers (it has none), and also drops `clientId === credentials.clientId` |
| Its Management API grant | `cgr_YB9YF1QZSQhlD7nH`, 283 scopes | `list` keeps only grants of owned clients or owned APIs, and drops any grant whose `client_id` is the credentials' client; a grant on the Management API (`https://<tenant domain>/api/v2/`) is listed, changed or deleted only when its client carries Alchemy's markers (W1 decision: the per-host binding clients need Management API grants) |
| "Default App" | a regular client with no metadata | no markers, so never listed |
| "All Applications" | `global: true` | dropped explicitly (`global === true`) |
| Auth0 Management API resource server | `is_system: true`, id `6b1bba1f93ca6ace21b11a07` | dropped explicitly (`is_system === true`); `delete` and `update` refuse `is_system` before any call |
| Default database connection `Username-Password-Authentication` | `con_rQqMXxDkBHUZq1IJ`, strategy `auth0`, no metadata | no markers, so never listed |
| `google-oauth2` social connection | `con_L66tpRuOJvp7woEl`, no metadata | no markers, so never listed |
| Installed marketplace Actions | none today | Action `list` drops `installed_integration_id` and names not of our shape |
| Tenant signing and encryption keys | 2 + 2 | EncryptionKey `list` returns `[]` and the type declares `nuke: { skip: true }`; signing keys are bindings only |
| Tenant settings and every singleton | — | `nuke: { singleton: true }` |

`list` never relies on a name alone where markers exist.

## Replacement rules

Auth0 rejects these fields on PATCH (absent from the update schema, or documented as create-only), so `diff` returns `replace` when they change. Everything else updates in place.

| Resource | Replaces on |
| --- | --- |
| Client | `resourceServerIdentifier`, `clientAuthenticationMethods.workload_federation` |
| ClientGrant | `client`, `audience`, `subjectType`, `defaultFor` |
| ClientCredential | every prop except `expiresAt` |
| CimdClient | `metadataUrl` |
| ResourceServer | `identifier` |
| Connection | `name`, `strategy` |
| ConnectionScimConfiguration, ConnectionDirectoryProvisioning | `connection` |
| ConnectionScimToken, ConnectionKey, OrganizationClientGrant, NetworkAclKey | every prop (existence-only) |
| Action | `trigger.id` |
| ActionModule | `name`, `apiVersion` |
| Agent | `clientId`, `externalAgentId` |
| CustomDomain | `domain`, `type`, `verificationMethod` |
| LogStream | `type`, `startFrom` |
| EventStream | `destination.type` when it is or becomes `eventbridge` (PATCH accepts only webhook and action destinations) |
| TokenExchangeProfile | `action`, `type` |
| FlowVaultConnection | `appId` |
| OrganizationDiscoveryDomain | `organization`, `domain` |
| OrganizationClient | `organization`, `client` |
| RateLimitPolicy | `resource`, `consumer`, `consumerSelector` |
| Experiment | `featureFlag`, `allocationStrategy` |
| FeatureFlagVariation | `featureFlag` |
| VerifiableCredentialTemplate | `customCertificateAuthority`, `type` |
| EncryptionKey | `type` |
| Keyed singletons | their key (`PhoneProvider.name`, `PhoneTemplate.type`, `EmailTemplate.template`, `GuardianFactor.name`, `PromptCustomText.prompt/language`, `PromptPartial.prompt`, `PromptRendering.prompt/screen`, `SelfServiceProfileCustomText.profile/language/page`) |

Role, Organization (its name is updatable), Form, Flow, NetworkAcl, SelfServiceProfile, UserAttributeProfile and the tenant singletons never replace. Fields marked "checked in the wave" in an area file (Portal `slug`, WorkloadIdentityIssuer `issuer`) are confirmed by the first test.

## Not-found semantics and typed errors

Distilled maps errors by HTTP status only. The body is `{ statusCode, error, errorCode?, message }`. Every operation gets the generic status classes, so a missing client and a missing role are the same `NotFound`. 80 operations that take an id declare no 404 at all, among them `deleteClient`, `deleteClientGrant`, `deleteConnection` and `deleteResourceServer`.

Rules:

- `read` returns `undefined` on the resource's typed not-found tag. `delete` treats it as success.
- A malformed id answers **400** `invalid_uri` on most endpoints, not 404. Providers only send ids Auth0 returned, so they do not handle it.
- The waves check whether each `delete` on a missing object answers 404 or 204, and add the tag to the delete operation when it is 404.

Tags to patch (OpenAPI patches in `submodules/distilled/packages/auth0/patches/`). Do not patch them in the catalog wave; each implementing wave patches the ones its tests hit:

| Tag | Matcher (from the probes) | Operations |
| --- | --- | --- |
| `ClientNotFound` | 404 `inexistent_client` | getClient, updateClient, deleteClient, credentials, rotate secret |
| `ResourceServerNotFound` | 404 `inexistent_resource_server` | get/update/delete resource server |
| `ConnectionNotFound` | 404 `inexistent_connection` | connection operations and its sub-resources |
| `ClientGrantNotFound` | 404 `inexistent_client_grant` "The grant does not exist." | get/update/delete client grant |
| `RoleNotFound` | 404 + message "The role does not exist." (no errorCode) | role operations |
| `OrganizationNotFound` | 404 + message includes "No organization found by that id" | organization operations and sub-resources |
| `ActionNotFound` | 404 + message "Tenant does not exist." (sic, on actions, versions and EA modules) | actions, action versions |
| `ActionModuleNotFound` | same message on `/actions/modules/{id}` | EA action modules |
| `EventStreamNotFound` | 404 "The requested stream does not exist." | event streams |
| `LogStreamNotFound` | unknown: a malformed id answers **500**; probe a real deleted id in W3 | log streams |
| `FormNotFound` / `FlowNotFound` / `FlowVaultConnectionNotFound` | 404 "Form not found" / "Flow not found" / "Connection not found" | forms, flows, vault connections |
| `NetworkAclNotFound` | 404 "NetworkACL with this ID was not found" | network ACLs |
| `ConnectionProfileNotFound` | 404 "Connection profile not found." | connection profiles |
| `PhoneProviderNotFound` / `PhoneTemplateNotFound` | 404 "Notification Resource not found" (one message for both paths) | branding phone |
| `GroupNotFound` | 404 `inexistent_group` | groups |
| `SelfServiceProfileNotFound` | 404 message includes "not found" on `/self-service-profiles/{id}` | self-service profiles |
| `TokenExchangeProfileNotFound` | 404 "Token exchange profile not found." | token exchange profiles |
| `CustomDomainNotFound` | 404 `inexistent_custom_domain` | custom domains |
| `EncryptionKeyNotFound` | 404 `inexistent_encryption_key` | encryption keys |
| `SigningKeyNotFound` | 404 `inexistent_tenant_key` | signing keys |
| `UserNotFound` | 404 `inexistent_user` | users bindings |
| `EmailProviderNotConfigured` | 404 `inexistent_email_provider` | email provider |
| `EmailTemplateNotFound` | 404 `inexistent_email_template` | email templates |
| `BrandingThemeNotFound` | 404 `theme_not_found` | branding themes |
| `UserAttributeProfileNotFound` | 404 "User attribute profile not found." | EA user attribute profiles |
| `CustomDomainRequired` | 403 `operation_not_supported` "This feature requires at least one custom domain…" | universal login template, partials, ACUL |
| `FeatureNotEnabled` | 403 `feature_not_enabled` | custom signing keys, VC templates, portals |
| `FeatureNotEntitled` | 403 `feature_not_entitled` | experimentation |
| `InsufficientEntitlement` | 403 `insufficient_entitlement` | network ACL keys |
| `InsufficientScope` | 403 `insufficient_scope` | EA agents, workload identity issuers (and any binding whose client lacks a scope) |
| `HooksDeprecated` / `LegacyMfaPhoneProviderNotAllowed` | 403 `hooks_not_allowed` / `legacy_mfa_phone_provider_not_allowed` | only if a probe test needs them (the operations are internal) |

Other distilled gaps (INDEX `distilled` rows):

- **Pagination.** None of the 495 operations is a paginated operation. `list` and permission syncs must read every page, so W1 adds pagination traits (page/per_page/include_totals, or `from`/`take` checkpoints) to the list operations.
- **`subscribeEvents`** returns `text/event-stream`; distilled decodes a single response.
- **`postUsersImports`** is `multipart/form-data` and its response is generated as `{}`.
- **`updateResourceServer`** declares its success as 201 (Auth0 answers 200): check the decoder in W1.
- **`putPartials`** request and response are generated empty.
- **Authentication API** (`/oauth/token` for any audience, JWKS, OIDC discovery, `/userinfo`) is not in distilled: it needs a manual spec for the token bindings.

Auth0 is **one** distilled service. Only one agent at a time may patch `patches/` and regenerate `src/services/auth0.ts`, so the waves serialize their patch steps (or one agent owns all patches and the others send it requests).

## Bindings and identity

A binding gives a runtime (a Worker, a Lambda, an Action) a typed client for Management API operations on one resource (`Auth0.CreateOrganizationInvitation(org)`) or on the tenant (`Auth0.CreateUser()`).

- **Keyed path (the only one available today).** `Auth0Bindings` creates, per host, one M2M `Client` and one `ClientGrant` on the Management API with the union of the scopes the host's bindings need. The host gets `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID` and `AUTH0_CLIENT_SECRET` (`Redacted`, deployed as a secret). At runtime the binding fetches a client-credentials token and caches it until shortly before it expires.
- **Least privilege stops at the operation.** Auth0 scopes are tenant-wide per object type: `create:organization_invitations` allows invitations to every organization, not one. The binding's client checks the bound id, but the token itself can do more. The binding JSDoc says so.
- **Token budget.** Auth0 plans cap the M2M tokens issued per month (small on the Free plan). The token cache is mandatory, and tests reuse one token per host.
- **Keyless path (blocked).** A Client with `client_authentication_methods.workload_federation: { issuer_id, rules }` that trusts a `WorkloadIdentityIssuer` authenticates with the host's own signed OIDC token (Cloud Run, Lambda via a token broker, GitHub Actions, Fly). This is the preferred path per the federated-identity doctrine, and `Auth0Bindings` should switch to it per host when the host has a platform identity. It is Early Access: `GET /workload-identity-issuers` → 403 `insufficient_scope` "expected any of: read:workload_identity_issuers" (probe). Status: blocked, vendor approval.
- **Actions issue no identity token**, so a binding hosted in an Action always takes the keyed path (the secret is an Action secret).
- **Organization provisioning at runtime** (create an organization per customer at sign-up) is an open decision, below.

## Runtime: Auth0 Actions

An Action is Auth0's only compute: Node code that runs on a trigger inside a login, token or registration flow. It is cataloged as a runtime with two forms (actions.md):

- **Effectful form**: `Auth0.Action("AddClaims", { main: import.meta.url, trigger: "credentials-exchange" }, Effect.gen(...))` with `onExecute<Trigger>` handlers and bindings. `effect` and `@distilled.cloud/*` ship as Action npm `dependencies`, not bundled, so the uploaded code stays small.
- **Async form**: `main` points at a plain handler file; `env` becomes Action secrets, typed by `Auth0.InferEnv`.
- **Limits** (to confirm in W2): code size about 100 KB, about 20 s per execution, request-scoped (no durable work), runtimes `node22` and `node18-actions` (probe). Action modules (EA) are capped at 64 KiB.
- **Triggers** (probe): trigger-bound `post-login` v3, `credentials-exchange` v2, `pre-user-registration` v2, `post-user-registration` v2, `post-change-password` v2, `send-phone-message` v2, `password-reset-post-challenge` v1, `custom-phone-provider` v1, `custom-email-provider` v1. Entity-bound (the Action is referenced by another resource): `custom-token-exchange` (TokenExchangeProfile), `event-stream` (EventStream), `password-hash-migration` (Connection), `mcp-tool`. `supported_triggers` takes one trigger.
- **Tests** use `credentials-exchange`: the test fetches an M2M token and checks a claim the Action added, with no browser.

## Event sources

| Event source | How it reaches a runtime | Wave |
| --- | --- | --- |
| Action triggers | the Action itself is the handler (trigger-bound) | W2 |
| `Auth0.LogStreamEventSource` | an `http` log stream posts log batches to the runtime's URL with a shared authorization header; on AWS an `eventbridge` sink feeds a partner event bus | W3 |
| `Auth0.EventStreamEventSource` | an event stream posts CloudEvents to a `webhook`, an AWS `eventbridge` partner source, or an `action` | W3 |
| `Auth0.EventSubscription` | `GET /events` Server-Sent Events with a resumable cursor, for long-running hosts (containers, servers) | W3, needs distilled SSE |

Log streams and event streams are plan-gated: they must run before the trial ends.

## Workflow engine

Out of scope. Auth0 has no code-first durable execution engine: Forms and Flows are no-code JSON node graphs with no durable sleep, no external-event wait a run can be signalled through, and no API to start a run; Actions are request-scoped. There is nothing to implement Effect's `WorkflowEngine` on.

## Websites

Not applicable: Auth0 hosts no user websites. Universal Login pages are configured by the Branding, Prompt and template singletons. No rows.

## Out of scope

Only these, each with a valid reason (also in `website/src/content/docs/auth0/index.mdx`):

- **End-user data as resources**: users, sessions, refresh tokens, grants, device credentials, user blocks, logs, stats, jobs, tickets, groups (synced from directories, no create API), organization members, invitations, Guardian enrollments. Apps create them at runtime; they are bindings.
- **Rules and rules configs**: deprecated, end of life; Actions replace them.
- **Hooks**: deprecated, the API is read-only (403 `hooks_not_allowed`).
- **Legacy Guardian SMS and phone provider/template settings**: deprecated (403 `legacy_mfa_phone_provider_not_allowed`); `PhoneProvider` and `PhoneTemplate` replace them.
- **Workflow engine**: above.

## Testing on the trial tenant

- The test tenant `alchemy-test.eu.auth0.com` is on a trial that ends around **2027-01-02**, then drops to the Free plan. Plan-gated features (log streams, event streams, custom domains, attack protection beyond brute force, Guardian push/phone/Duo, organizations at scale, self-service SSO, network ACLs, custom token exchange) must have their waves done and verified before then. After the trial they stay implemented and their tests are skipIf-gated with the typed entitlement tag.
- **Rate limits.** The free tenant's logs show `api_limit` "Global limit has been reached", and a probe hung for more than 180 s on retries. Auth0 suites run with a low concurrency, every retry is bounded (≤ 8 tries, ≤ 45 s), and singleton suites hold `auth0:tenant`.
- **Early Access.** EA endpoints that answered 200 to a read (action modules, client profiles, rate limit policies, user attribute profiles, supplemental signals, search) are `missing`: the wave probes the create and marks them blocked with the exact error if it is refused. EA endpoints that answered 403 are `blocked` with the error in the row.

## Open decisions for the coordinator

1. **Runtime organization provisioning.** Add tenant-level bindings over `createOrganization` / `postEnabledConnections` so a sign-up handler can create a customer organization? The operations are classified resource-lifecycle; a binding would reuse them.
2. **Request Early Access** for workload identity federation (keyless bindings), Experiment Center, Portals, custom signing keys, verifiable credentials and Agents on the test tenant, or leave them blocked.
3. **EventBridge and Event Grid sinks** need an AWS (and Azure) account in the same test. Run them as cross-provider tests in W3, or gate them.
