# Auth0 catalog: Email provider

Management API tag `emails`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

The tenant's email delivery provider (SMTP, SendGrid, Mailgun, SES, Mandrill, SparkPost, Azure CS, MS365, or `custom` through a `custom-email-provider` Action). One per tenant.

## Resources

### Auth0.EmailProvider

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

- **Props:** `name` (provider), `enabled?`, `defaultFromAddress?`, `credentials` (write-only `Redacted`), `settings?`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `name`, `enabled`, `defaultFromAddress`, `settings` (credentials never read back)
- **Lifecycle:** `deleteProvider` (delete) · `getProvider` (read/capture) · `patchProvider` (update/restore) · `postProvider` (create)
- **Reconcile:** observe `getProvider` (404 `inexistent_email_provider` when none); a provider found without our state is `Unowned`; ensure `postProvider` (409 → re-observe); sync `patchProvider`
- **Delete:** `deleteProvider` when no provider existed before the stack created it; otherwise restore the captured settings (credentials cannot be captured: the delete then deletes and documents it)
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** `getProvider` → 404 errorCode `inexistent_email_provider` "There is not a configured email provider" (probe); patch `EmailProviderNotConfigured`
- **Testability:** yes with `name: custom` + a custom-email-provider Action, or SMTP with dummy credentials; label `auth0:tenant`

## Bindings

None.

## Event sources

None.

## Testability

yes.

## Priority

P1, wave W4.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `deleteProvider` |  | `DELETE /emails/provider` | delete:email_provider | resource-lifecycle | EmailProvider | delete |
| `getProvider` |  | `GET /emails/provider` | read:email_provider | resource-lifecycle | EmailProvider | read/capture |
| `patchProvider` |  | `PATCH /emails/provider` | update:email_provider | resource-lifecycle | EmailProvider | update/restore |
| `postProvider` |  | `POST /emails/provider` | create:email_provider | resource-lifecycle | EmailProvider | create |
<!-- operations:end -->
