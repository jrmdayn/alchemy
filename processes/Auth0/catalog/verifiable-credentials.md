# Auth0 catalog: Verifiable credentials

Management API tag `verifiable-credentials`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Templates for verifying verifiable credentials (mDL / ISO 18013-5 presentations): which issuers are trusted and what is requested.

## Resources

### Auth0.VerifiableCredentialTemplate

Kind: resource · Wave: — · Priority: P3 · Status: blocked: vendor approval — GET /verifiable-credentials/verification/templates → 403 feature_not_enabled 'This feature is not enabled for this tenant.'

- **Props:** `name`, `type`, `dialect`, `presentation`, `customCertificateAuthority?`, `wellKnownTrustedIssuers`
- **Replacement:** `customCertificateAuthority` (create-only), `type`
- **Attributes:** `templateId`, props
- **Lifecycle:** `deleteVcTemplatesById` (delete) · `getVcTemplates` (list) · `getVcTemplatesById` (read) · `patchVcTemplatesById` (update) · `postVcTemplates` (create)
- **Ownership:** name prefix
- **`list`:** `getVcTemplates` by name shape
- **nuke:** none
- **Testability:** no — `GET /verifiable-credentials/verification/templates` → 403 errorCode `feature_not_enabled` "This feature is not enabled for this tenant." (probe)

## Bindings

None.

## Event sources

None.

## Testability

Blocked: vendor approval. Request: enable verifiable credentials on the test tenant.

## Priority

P3.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `deleteVcTemplatesById` |  | `DELETE /verifiable-credentials/verification/templates/{id}` | delete:vdcs_templates | resource-lifecycle | VerifiableCredentialTemplate | delete |
| `getVcTemplates` |  | `GET /verifiable-credentials/verification/templates` | read:vdcs_templates | resource-lifecycle | VerifiableCredentialTemplate | list |
| `getVcTemplatesById` |  | `GET /verifiable-credentials/verification/templates/{id}` | read:vdcs_templates | resource-lifecycle | VerifiableCredentialTemplate | read |
| `patchVcTemplatesById` |  | `PATCH /verifiable-credentials/verification/templates/{id}` | update:vdcs_templates | resource-lifecycle | VerifiableCredentialTemplate | update |
| `postVcTemplates` |  | `POST /verifiable-credentials/verification/templates` | create:vdcs_templates | resource-lifecycle | VerifiableCredentialTemplate | create |
<!-- operations:end -->
