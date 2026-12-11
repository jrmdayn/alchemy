# Auth0 catalog: Custom domains

Management API tag `custom-domains`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A custom domain (`login.example.com`) serves Universal Login and the Authentication API under the user's own host name. Several Universal Login features (page templates, partials, ACUL rendering) require one.

## Resources

### Auth0.CustomDomain

Kind: resource · Wave: W5a · Priority: P1 · Status: missing

- **Props:** `domain`, `type` (`auth0_managed_certs` | `self_managed_certs`), `verificationMethod?` (`txt`), `tlsPolicy?`, `customClientIpHeader?`, `domainMetadata?` (≤ 7 user keys), `relyingPartyIdentifier?`
- **Replacement:** `domain`, `type`, `verificationMethod` (create-only)
- **Attributes:** `customDomainId`, `domain`, `status` (`pending_verification` → `ready`), `verification` (the DNS record to create: `cname` target / `txt` value), `originDomainName`, `primary`
- **Lifecycle:** `createCustomDomain` (create) · `deleteCustomDomain` (delete) · `getCustomDomain` (read / wait for ready) · `getCustomDomains` (list / observe by domain) · `postVerify` (verify once the DNS record exists) · `updateCustomDomain` (update)
- **Reconcile:** observe by id, else `getCustomDomains` by domain; ensure `createCustomDomain` (409 → re-observe); sync `updateCustomDomain`; when `status` is `pending_verification`, call `postVerify` and poll `getCustomDomain` (bounded, ≤ 90 s) — the DNS record itself is the user's job (a Cloudflare `DnsRecord` from `customDomain.verification`)
- **Delete:** `deleteCustomDomain`; missing is success
- **Ownership:** `domain_metadata` markers (10 keys)
- **`list`:** `getCustomDomains` filtered by markers
- **nuke:** none of its own; DefaultCustomDomain is a singleton
- **Not found:** `getCustomDomain` → 404 errorCode `inexistent_custom_domain` "The custom domain cd_… does not exist" (probe); patch `CustomDomainNotFound`
- **Testability:** limited — create a CNAME in the standing Cloudflare test zone (`alchemy-test-2.us`) in the same stack; Auth0 certificate issuance can take minutes: gate the `ready` assertion behind `AUTH0_TEST_CUSTOM_DOMAIN=1`; the Free plan requires a credit card on file for custom domains (works during the trial)

### Auth0.DefaultCustomDomain

Kind: singleton · Wave: W5a · Priority: P2 · Status: missing

Which domain (the canonical `*.auth0.com` one or a custom domain) Auth0 uses by default in emails and links.

- **Props:** `domain`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `domain`
- **Lifecycle:** `getDefault` (read/capture) · `patchDefault` (update/restore)
- **Delete:** restore the value captured on first reconcile; never resets to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** limited — needs a ready CustomDomain; probe: `GET /custom-domains/default` → `{ domain: "alchemy-test.eu.auth0.com" }`

## Bindings

None.

## Event sources

None.

## Testability

limited (DNS + certificate wait).

## Priority

P1, wave W5a (before the trial ends: it gates UniversalLoginTemplate, PromptPartial, PromptRendering).

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createCustomDomain` |  | `POST /custom-domains` | create:custom_domains | resource-lifecycle | CustomDomain | create |
| `deleteCustomDomain` |  | `DELETE /custom-domains/{id}` | delete:custom_domains | resource-lifecycle | CustomDomain | delete |
| `getCustomDomain` |  | `GET /custom-domains/{id}` | read:custom_domains | resource-lifecycle | CustomDomain | read / wait for ready |
| `getCustomDomains` |  | `GET /custom-domains` | read:custom_domains | resource-lifecycle | CustomDomain | list / observe by domain |
| `getDefault` |  | `GET /custom-domains/default` | read:custom_domains | resource-lifecycle | DefaultCustomDomain | read/capture |
| `patchDefault` |  | `PATCH /custom-domains/default` | update:custom_domains | resource-lifecycle | DefaultCustomDomain | update/restore |
| `postTestDomain` |  | `POST /custom-domains/{id}/test` | read:custom_domains | internal |  | reachability check from the dashboard; reconcile waits on status through getCustomDomain |
| `postVerify` |  | `POST /custom-domains/{id}/verify` | create:custom_domains | resource-lifecycle | CustomDomain | verify once the DNS record exists |
| `updateCustomDomain` |  | `PATCH /custom-domains/{id}` | update:custom_domains | resource-lifecycle | CustomDomain | update |
<!-- operations:end -->
