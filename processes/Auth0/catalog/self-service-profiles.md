# Auth0 catalog: Self-service profiles (Self-Service SSO)

Management API tag `self-service-profiles`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A self-service profile lets a B2B customer's admin configure their own enterprise SSO connection through a ticket link: the profile sets the branding, allowed strategies and user attributes, and an SSO ticket is the link a runtime creates for one customer.

## Resources

### Auth0.SelfServiceProfile

Kind: resource · Wave: W5a · Priority: P2 · Status: missing

- **Props:** `name`, `description?`, `branding?`, `allowedStrategies?`, `userAttributes?`, `userAttributeProfile?`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `profileId`, props
- **Lifecycle:** `createSelfServiceProfile` (create) · `deleteSelfServiceProfile` (delete) · `getSelfServiceProfile` (read) · `getSelfServiceProfiles` (list) · `updateSelfServiceProfile` (update)
- **Ownership:** name prefix
- **`list`:** `getSelfServiceProfiles` by name shape
- **nuke:** `dependsOn: ["Auth0.UserAttributeProfile"]` when one is referenced
- **Not found:** 404 "Profile with ID: … not found" (probe); patch `SelfServiceProfileNotFound`
- **Testability:** yes (Self-Service SSO is an Enterprise feature: run during the trial)

### Auth0.SelfServiceProfileCustomText

Kind: singleton · Wave: W5a · Priority: P3 · Status: missing

Custom text for one page (`get-started`) in one language of a profile.

- **Props:** `profile`, `language`, `page`, `text`
- **Replacement:** `profile`, `language`, `page`
- **Attributes:** same
- **Lifecycle:** `getSelfServiceProfileCustomText` (read/capture) · `putSelfServiceProfileCustomText` (update/restore)
- **Reconcile:** `getSelfServiceProfileCustomText` (capture) → `putSelfServiceProfileCustomText`
- **Delete:** `putSelfServiceProfileCustomText` with `{}` (deleted with the profile anyway)
- **Ownership:** inherits the owned profile
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes, with SelfServiceProfile

## Bindings

`CreateSsoTicket` (bound to a SelfServiceProfile) is the runtime operation: a customer-onboarding handler creates the link for one customer.
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.RevokeSsoTicket` | `postRevoke` | SelfServiceProfile | delete:sso_access_tickets | missing |
| `Auth0.CreateSsoTicket` | `postSsoTicket` | SelfServiceProfile | create:sso_access_tickets | missing |

## Event sources

None.

## Testability

yes during the trial.

## Priority

P2, wave W5a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createSelfServiceProfile` |  | `POST /self-service-profiles` | create:self_service_profiles | resource-lifecycle | SelfServiceProfile | create |
| `deleteSelfServiceProfile` |  | `DELETE /self-service-profiles/{id}` | delete:self_service_profiles | resource-lifecycle | SelfServiceProfile | delete |
| `getSelfServiceProfile` |  | `GET /self-service-profiles/{id}` | read:self_service_profiles | resource-lifecycle | SelfServiceProfile | read |
| `getSelfServiceProfileCustomText` |  | `GET /self-service-profiles/{id}/custom-text/{language}/{page}` | read:self_service_profile_custom_texts | resource-lifecycle | SelfServiceProfileCustomText | read/capture |
| `getSelfServiceProfiles` |  | `GET /self-service-profiles` | read:self_service_profiles | resource-lifecycle | SelfServiceProfile | list |
| `postRevoke` |  | `POST /self-service-profiles/{profileId}/sso-ticket/{id}/revoke` | delete:sso_access_tickets | binding | RevokeSsoTicket |  |
| `postSsoTicket` |  | `POST /self-service-profiles/{id}/sso-ticket` | create:sso_access_tickets | binding | CreateSsoTicket |  |
| `putSelfServiceProfileCustomText` |  | `PUT /self-service-profiles/{id}/custom-text/{language}/{page}` | update:self_service_profile_custom_texts | resource-lifecycle | SelfServiceProfileCustomText | update/restore |
| `updateSelfServiceProfile` |  | `PATCH /self-service-profiles/{id}` | update:self_service_profiles | resource-lifecycle | SelfServiceProfile | update |
<!-- operations:end -->
