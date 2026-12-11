# Auth0 provider — handoff

Read this first if you are picking up the Auth0 provider in a new session (for
example a cloud session). It carries what the previous session learned that is
not in the code. `processes/` is gitignored; this folder is force-added on the
branch for the handoff and must be removed before any PR.

## Goal

Build `@alchemy.run/auth0` end to end with the `alchemy-provider` skill
(`.agents/skills/alchemy-provider/SKILL.md`): every Auth0 Management API
operation becomes a resource lifecycle, a binding, an event source, or an
`out-of-scope` row with a reason. Jeremie asked to "go as far as possible".

## Where things are

| What | Where |
| --- | --- |
| Alchemy branch | `feat/auth0-provider` (fork `jrmdayn/alchemy`) |
| Distilled branch | `feat/auth0-client-credentials` (fork `jrmdayn/distilled`), commit `79c8ff4ce` adds client-credentials login |
| Order book | `processes/Auth0/catalog/INDEX.md` (status counts + wave plan), `README.md` (cross-cutting decisions), one `<area>.md` per Management API tag, `operations.json` |
| Coverage audit | `node scripts/audit-auth0-service.ts` (`--write` regenerates tables, `--json`) |
| Login check | `packages/integration-tests/test/Auth0/Credentials.test.ts` |

## Bootstrap a fresh clone

A fresh clone has an empty `submodules/distilled`, and the pinned commit only
exists on the fork:

```sh
git submodule init submodules/distilled
git config submodule.submodules/distilled.url https://github.com/jrmdayn/distilled.git
git submodule update submodules/distilled
pnpm install
pnpm test:integration test/Auth0/Credentials.test.ts --retry 0 --timeout 90000
```

Credentials: locally they are in the Alchemy profile `testing` (add
`--profile testing`). In a cloud environment they come from the environment
variables `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET`, which win
over any profile. Never print them.

Run the CLI from this checkout (`pnpm exec alchemy …`): another checkout's CLI
does not know the Auth0 provider and fails with "Auth provider 'Auth0' is not
registered".

## Test tenant

- `alchemy-test.eu.auth0.com` (EU), dedicated to tests.
- Free plan with a paid-features trial that ends around **2027-01-02**. Waves
  W2–W5a in `INDEX.md` use trial features: run them before that date, and
  capture each feature's Free-plan error afterwards for the ungated probe test.
- Early Access is not enabled (it needs an Auth0 support ticket). EA rows stay
  `blocked: vendor approval`.
- The tenant hits Auth0's global rate limit (`api_limit`). Keep retries
  bounded; `getUserBlocks` once hung for more than 180 s.

## Safety (never break these)

`list`, nuke and `delete` must never touch: the tests' own Machine to Machine
app (`clientId === credentials.clientId`) and its Management API client grant,
the Default App, "All Applications" (`global: true`), the Management API
resource server (`is_system`), the default database and google-oauth2
connections. `README.md` in the catalog says how each guard works.

## How to work

- One agent at a time. Never run heavy commands (tsrs/tsc, type checks, lint,
  test suites) in parallel, not across sub-agents either. Say so in every
  sub-agent brief.
- Use sub-agents for implementation; the coordinator owns the type check
  (`pnpm exec tsrs -b`), commits at each wave boundary, and updates
  `INDEX.md` counts.
- Auth0 is one distilled service (`src/services/auth0.ts`), so only one agent
  patches distilled at a time. Run formatting and tools from the alchemy root:
  `pnpm` inside `submodules/distilled` starts a second workspace install that
  breaks the `effect` links.
- Naming is flat like Stripe and GitHub: `Auth0.Client`, `Auth0.GetUser`.
- Plain `test(...)` does not provide the Auth0 credentials; SDK calls in tests
  run inside `test.provider(...)`.
- After each wave, check the tenant for leftovers (objects with Alchemy
  markers that a finished test should have deleted) and treat any as bugs.
- Report to Jeremie with the `INDEX.md` counts per status. Be concrete and
  define non-obvious terms.

## Decisions taken after the catalog

1. `getOrganization`, `getOrganizations`, `getOrganizationByName`, `getRole`
   and `getRoles` are both lifecycle operations and bindings (the skill: a read
   users call at runtime is a binding even when a lifecycle uses it). Fix their
   classification in `operations.json` during wave 1.
2. Cross-account sinks (EventBridge, Event Grid) in W3 are gated behind a flag
   until that cloud's credentials are in the environment.
3. Wave 1 also adds the pagination traits and the resource-specific not-found
   tags its resources need, as distilled patches.

## Wave 1 (done, 2026-12-11)

Client, ClientGrant, ResourceServer, Role, Connection and Organization are
`tested`: `pnpm test:integration test/Auth0 --retry 0` passes 10 of 10, and
the tenant holds only its standing objects afterwards. Distilled commit
`a054fd0d9` (branch `feat/auth0-client-credentials`) adds the pagination
traits (`paginateOffset` for `page`/`per_page`, `paginateCursor` for
`from`/`take`) and the not-found tags (`ClientNotFound`,
`ClientGrantNotFound`, `ResourceServerNotFound`, `ConnectionNotFound`,
`RoleNotFound`, `OrganizationNotFound`).

What wave 1 learned:

- **Ownership.** Clients and Connections carry `alchemy::stack/stage/id` in
  their metadata. Organization metadata keys must match
  `/^[a-zA-Z0-9]\w*$/`, so Organizations carry `alchemy_stack/stage/id`
  (`organizationMetadataKeys` in `Ownership.ts`). ResourceServers and Roles
  have no metadata: they are owned by their generated name
  (`hasPhysicalNameShape`, which also matches names cut to 64 characters).
  ClientGrants are owned through their client or their API.
- **Metadata updates.** Client and Connection metadata PATCH merges, and
  `null` removes a key. Organization metadata PATCH replaces the whole map
  and rejects `null`.
- **Management API grants.** A ClientGrant on the Management API is allowed
  only for a Client carrying Alchemy's markers (needed by the per-host
  binding clients of W2). The deploy's own grant is never touched.
- **Rate limit.** The tenant-wide bucket answers 429 "Global limit has been
  reached" when several test files run together. `internal/Retry.ts` waits 1
  to 10 seconds between throttled attempts, up to 12 retries.
- **Connections.** `options` PATCH replaces the whole object: the provider
  sends what Auth0 holds merged with the props. `show_as_button: false` on an
  organization's enabled connection works only for enterprise connections.

## Next step

Wave 2 from `INDEX.md`: `Auth0.Action` (effectful and async forms, trigger
binding, `InferEnv`, bundle), ActionModule (EA), and the `Auth0Bindings`
keyed path.
