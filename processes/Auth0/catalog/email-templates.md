# Auth0 catalog: Email templates

Management API tag `email-templates`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Templates for the emails Auth0 sends (verify email, welcome, reset password, MFA enrollment, blocked account, user invitation…). Keyed by template name; no delete API.

## Resources

### Auth0.EmailTemplate

Kind: singleton · Wave: W4 · Priority: P2 · Status: missing

- **Props:** `template` (name, e.g. `verify_email`), `body`, `from`, `subject`, `syntax` (`liquid`), `resultUrl?`, `urlLifetimeInSeconds?`, `includeEmailInRedirect?`, `enabled`
- **Replacement:** `template`
- **Attributes:** same
- **Lifecycle:** `createEmailTemplate` (create) · `getEmailTemplate` (read/capture) · `putEmailTemplate` (restore the captured template on delete) · `updateEmailTemplate` (update)
- **Reconcile:** observe `getEmailTemplate` (404 `inexistent_email_template` when never configured); create with `createEmailTemplate` or update with `updateEmailTemplate`
- **Delete:** restore the captured template with `putEmailTemplate`; when none existed, `updateEmailTemplate` with `enabled: false` (no delete API)
- **Ownership:** keyed singleton per template name
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** 404 errorCode `inexistent_email_template` "The template does not exist." (probe); patch `EmailTemplateNotFound`
- **Testability:** yes; label `auth0:tenant`; the wave checks whether a template saves without an EmailProvider

## Bindings

None.

## Event sources

None.

## Testability

yes.

## Priority

P2, wave W4.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createEmailTemplate` |  | `POST /email-templates` | create:email_templates | resource-lifecycle | EmailTemplate | create |
| `getEmailTemplate` |  | `GET /email-templates/{templateName}` | read:email_templates | resource-lifecycle | EmailTemplate | read/capture |
| `putEmailTemplate` |  | `PUT /email-templates/{templateName}` | update:email_templates | resource-lifecycle | EmailTemplate | restore the captured template on delete |
| `updateEmailTemplate` |  | `PATCH /email-templates/{templateName}` | update:email_templates | resource-lifecycle | EmailTemplate | update |
<!-- operations:end -->
