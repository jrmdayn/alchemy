# Auth0 catalog: Branding

Management API tag `branding`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Universal Login look and feel (colors, logo, font, theme, page template) plus the tenant's phone provider and phone templates (Auth0 files these under `/branding/phone`).

## Resources

### Auth0.Branding

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

- **Props:** `colors` (`primary`, `pageBackground`), `faviconUrl`, `logoUrl`, `font.url`
- **Replacement:** none (every prop updates in place)
- **Attributes:** same
- **Lifecycle:** `getBranding` (read/capture) · `updateBranding` (update/restore)
- **Delete:** restore the value captured on first reconcile (`PATCH` with the captured body); never returns to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes — `GET /branding` → 200 `{}` on a fresh tenant; label `auth0:tenant`

### Auth0.BrandingTheme

Kind: singleton · Wave: W4 · Priority: P2 · Status: missing

The Universal Login theme. A tenant holds at most one theme: create answers 409 when one exists.

- **Props:** `displayName?`, `borders`, `colors`, `fonts`, `pageBackground`, `widget`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `themeId` + the props
- **Lifecycle:** `createBrandingTheme` (create) · `deleteBrandingTheme` (delete) · `getBrandingTheme` (read) · `getDefaultBrandingTheme` (observe the tenant's single theme (adoption, create race)) · `updateBrandingTheme` (update)
- **Reconcile:** observe through `getDefaultBrandingTheme` (404 `theme_not_found` when none); a theme found without our state is `Unowned` (adopt only with `--adopt`); ensure `createBrandingTheme` (409 → re-observe); sync `updateBrandingTheme`
- **Delete:** `deleteBrandingTheme`; when the stack adopted a pre-existing theme, restore the captured theme instead
- **Ownership:** tenant singleton (one theme); no marker field
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** `getDefaultBrandingTheme` → 404 errorCode `theme_not_found`; patch `BrandingThemeNotFound`. `getBrandingTheme` with a malformed id → 400 `invalid_uri`
- **Testability:** yes; label `auth0:tenant`

### Auth0.UniversalLoginTemplate

Kind: singleton · Wave: W5a · Priority: P2 · Status: missing

The custom Universal Login page template (Liquid HTML).

- **Props:** `template` (HTML containing `{%- auth0:head -%}` and `{%- auth0:widget -%}`)
- **Replacement:** none (every prop updates in place)
- **Attributes:** `template`
- **Lifecycle:** `deleteUniversalLogin` (delete) · `getUniversalLogin` (read/capture) · `putUniversalLogin` (update)
- **Reconcile:** capture the current template (`getUniversalLogin`), `putUniversalLogin`
- **Delete:** restore the captured template, or `deleteUniversalLogin` when none existed
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** no template → 404 (verify); without a custom domain every call → 403 errorCode `operation_not_supported` "This feature requires at least one custom domain to be configured for the tenant." (probe); patch `CustomDomainRequired`
- **Testability:** limited — needs a verified `CustomDomain` in the same test (Cloudflare DNS record in the test zone); label `auth0:tenant`

### Auth0.PhoneProvider

Kind: singleton · Wave: W4 · Priority: P2 · Status: missing

The tenant's phone (SMS/voice) delivery provider: `twilio` or `custom` (a `custom-phone-provider` Action). One per tenant.

- **Props:** `name` (`twilio` | `custom`), `disabled?`, `configuration` (Twilio SID, from/messaging service, delivery methods), `credentials` (Twilio auth token, write-only `Redacted`)
- **Replacement:** `name` (provider type)
- **Attributes:** `providerId`, `name`, `channel`, `disabled`, `configuration`
- **Lifecycle:** `createPhoneProvider` (create) · `deletePhoneProvider` (delete) · `getBrandingPhoneProviders` (list / observe the configured provider) · `getPhoneProvider` (read) · `updatePhoneProvider` (update)
- **Reconcile:** observe `getBrandingPhoneProviders` (at most one); a provider found without our state is `Unowned`; ensure `createPhoneProvider`; sync `updatePhoneProvider` (credentials always sent, never read back)
- **Delete:** `deletePhoneProvider`
- **Ownership:** tenant singleton (one provider)
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** 404 "Notification Resource not found" (probe, real-format id); patch `PhoneProviderNotFound`. Malformed id → 400 "Bad Operation on Notification Resource"
- **Testability:** yes with `name: custom` + a custom-phone-provider Action (no Twilio account needed); label `auth0:tenant`

### Auth0.PhoneTemplate

Kind: singleton · Wave: W4 · Priority: P2 · Status: missing

A phone message template for one type (`otp_verify`, `otp_enroll`, `change_password`, `blocked_account`, `password_breach`). Four types exist on a fresh tenant (probe: 4 templates).

- **Props:** `type`, `disabled?`, `content` (`from`, `body.text`, `body.voice`, `syntax`)
- **Replacement:** `type`
- **Attributes:** `templateId`, `type`, `customizable`, `content`, `disabled`
- **Lifecycle:** `createPhoneTemplate` (create) · `deletePhoneTemplate` (delete (created templates)) · `getPhoneTemplate` (read) · `getPhoneTemplates` (list / observe by type) · `resetPhoneTemplate` (delete of a built-in template type resets it) · `updatePhoneTemplate` (update)
- **Reconcile:** observe `getPhoneTemplates` by type; when the type exists, update it in place (`updatePhoneTemplate`), else `createPhoneTemplate`
- **Delete:** built-in type: `resetPhoneTemplate`; a template this stack created: `deletePhoneTemplate`
- **Ownership:** keyed singleton per type
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** 404 "Notification Resource not found" (probe); patch `PhoneTemplateNotFound`
- **Testability:** yes; label `auth0:tenant`

## Bindings

None.

## Event sources

None.

## Testability

Branding, theme, phone provider (custom) and templates: yes. Universal Login template: needs a custom domain.

## Priority

P1 (Branding), P2 (the rest). Wave W4; UniversalLoginTemplate in W5a after CustomDomain.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createBrandingTheme` |  | `POST /branding/themes` | update:branding | resource-lifecycle | BrandingTheme | create |
| `createPhoneProvider` |  | `POST /branding/phone/providers` | create:phone_providers | resource-lifecycle | PhoneProvider | create |
| `createPhoneTemplate` |  | `POST /branding/phone/templates` | create:phone_templates | resource-lifecycle | PhoneTemplate | create |
| `deleteBrandingTheme` |  | `DELETE /branding/themes/{themeId}` | delete:branding | resource-lifecycle | BrandingTheme | delete |
| `deletePhoneProvider` |  | `DELETE /branding/phone/providers/{id}` | delete:phone_providers | resource-lifecycle | PhoneProvider | delete |
| `deletePhoneTemplate` |  | `DELETE /branding/phone/templates/{id}` | delete:phone_templates | resource-lifecycle | PhoneTemplate | delete (created templates) |
| `deleteUniversalLogin` |  | `DELETE /branding/templates/universal-login` | delete:branding | resource-lifecycle | UniversalLoginTemplate | delete |
| `getBranding` |  | `GET /branding` | read:branding | resource-lifecycle | Branding | read/capture |
| `getBrandingPhoneProviders` |  | `GET /branding/phone/providers` | read:phone_providers | resource-lifecycle | PhoneProvider | list / observe the configured provider |
| `getBrandingTheme` |  | `GET /branding/themes/{themeId}` | read:branding | resource-lifecycle | BrandingTheme | read |
| `getDefaultBrandingTheme` |  | `GET /branding/themes/default` | read:branding | resource-lifecycle | BrandingTheme | observe the tenant's single theme (adoption, create race) |
| `getPhoneProvider` |  | `GET /branding/phone/providers/{id}` | read:phone_providers | resource-lifecycle | PhoneProvider | read |
| `getPhoneTemplate` |  | `GET /branding/phone/templates/{id}` | read:phone_templates | resource-lifecycle | PhoneTemplate | read |
| `getPhoneTemplates` |  | `GET /branding/phone/templates` | read:phone_templates | resource-lifecycle | PhoneTemplate | list / observe by type |
| `getUniversalLogin` |  | `GET /branding/templates/universal-login` | read:branding | resource-lifecycle | UniversalLoginTemplate | read/capture |
| `putUniversalLogin` |  | `PUT /branding/templates/universal-login` | update:branding | resource-lifecycle | UniversalLoginTemplate | update |
| `resetPhoneTemplate` |  | `PATCH /branding/phone/templates/{id}/reset` | update:phone_templates | resource-lifecycle | PhoneTemplate | delete of a built-in template type resets it |
| `tryPhoneProvider` |  | `POST /branding/phone/providers/{id}/try` | create:phone_providers | internal |  | test send from the dashboard; the resource test verifies the provider through a real login flow instead |
| `tryPhoneTemplate` |  | `POST /branding/phone/templates/{id}/try` | create:phone_templates | internal |  | test send from the dashboard |
| `updateBranding` |  | `PATCH /branding` | update:branding | resource-lifecycle | Branding | update/restore |
| `updateBrandingTheme` |  | `PATCH /branding/themes/{themeId}` | update:branding | resource-lifecycle | BrandingTheme | update |
| `updatePhoneProvider` |  | `PATCH /branding/phone/providers/{id}` | update:phone_providers | resource-lifecycle | PhoneProvider | update |
| `updatePhoneTemplate` |  | `PATCH /branding/phone/templates/{id}` | update:phone_templates | resource-lifecycle | PhoneTemplate | update |
<!-- operations:end -->
