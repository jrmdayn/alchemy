# Auth0 catalog: Guardian (MFA)

Management API tag `guardian`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Multi-factor authentication: which factors are enabled, the MFA policy, remember-browser and session timeouts, per-factor settings (email and phone OTP, Duo, push providers), and enrollments (end-user data). The legacy SMS/phone provider, template and Twilio endpoints are deprecated: they answer 403 `legacy_mfa_phone_provider_not_allowed` "Insufficient privileges to use this deprecated feature. To handle Phone Provider/Templates refer to Tenant Phone Settings" (probe on all six GETs), so `PhoneProvider` / `PhoneTemplate` replace them.

## Resources

### Auth0.GuardianFactor

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

Enables or disables one factor: `sms`, `phone-message-hook`, `push-notification`, `email`, `duo`, `otp`, `webauthn-roaming`, `webauthn-platform`, `recovery-code` (probe lists 8).

- **Props:** `name` (factor), `enabled`
- **Replacement:** `name`
- **Attributes:** same fields as observed (secrets never read back)
- **Lifecycle:** `getFactors` (read/capture) · `putFactorsByName` (update/restore)
- **Delete:** restore the value captured on first reconcile; never resets to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes for `otp`, `email`, `webauthn-*`, `recovery-code`; push/duo/phone need paid MFA (trial); label `auth0:tenant`

### Auth0.GuardianPolicy

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

When MFA is required: `[]` (never), `["all-applications"]`, or `["confidence-score"]` (Adaptive MFA).

- **Props:** `policies`
- **Replacement:** none (every prop updates in place)
- **Attributes:** same fields as observed (secrets never read back)
- **Lifecycle:** `getPolicies` (read/capture) · `putPolicies` (update/restore)
- **Delete:** restore the value captured on first reconcile; never resets to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes; `confidence-score` is plan-gated (trial); label `auth0:tenant`

### Auth0.GuardianConfig

Kind: singleton · Wave: W4 · Priority: P2 · Status: missing

Remember-browser checkbox and MFA session timeouts.

- **Props:** `displayRememberMeCheckbox`, `rememberMeDefaultValue`, `mfaSessionInactivityTimeout`, `mfaSessionOverallTimeout`
- **Replacement:** none (every prop updates in place)
- **Attributes:** same fields as observed (secrets never read back)
- **Lifecycle:** `getGuardianSettings` (read/capture) · `setGuardianSettings` (update/restore)
- **Delete:** restore the value captured on first reconcile; never resets to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes; label `auth0:tenant`

### Auth0.GuardianEmailConfig

Kind: singleton · Wave: W4 · Priority: P2 · Status: missing

Email OTP length and expiry.

- **Props:** `otpLength`, `otpExpirationTime`
- **Replacement:** none (every prop updates in place)
- **Attributes:** same fields as observed (secrets never read back)
- **Lifecycle:** `getEmailFactorSettings` (read/capture) · `setEmailFactorSettings` (update/restore)
- **Delete:** restore the value captured on first reconcile; never resets to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes; label `auth0:tenant`

### Auth0.GuardianPhoneConfig

Kind: singleton · Wave: W4 · Priority: P2 · Status: missing

Phone OTP length and expiry, and the message types (`sms`, `voice`).

- **Props:** `otpLength`, `otpExpirationTime`, `messageTypes`
- **Replacement:** none (every prop updates in place)
- **Attributes:** same fields as observed (secrets never read back)
- **Lifecycle:** `getMessageTypes` (read/capture message types) · `getPhoneFactorSettings` (read/capture) · `putMessageTypes` (update/restore message types) · `setPhoneFactorSettings` (update/restore)
- **Reconcile:** `setPhoneFactorSettings` + `putMessageTypes` against observed values
- **Delete:** restore the value captured on first reconcile; never resets to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes; label `auth0:tenant`

### Auth0.GuardianDuoConfig

Kind: singleton · Wave: W4 · Priority: P3 · Status: missing

Duo Security integration keys.

- **Props:** `ikey`, `skey` (write-only `Redacted`), `host`
- **Replacement:** none (every prop updates in place)
- **Attributes:** same fields as observed (secrets never read back)
- **Lifecycle:** `getFactorDuoSettings` (read/capture) · `patchFactorDuoSettings` (update) · `putFactorDuoSettings` (restore)
- **Reconcile:** `patchFactorDuoSettings`; restore with `putFactorDuoSettings`
- **Delete:** restore the value captured on first reconcile; never resets to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** limited — needs Duo keys; the wave checks whether dummy keys save; plan-gated

### Auth0.GuardianPushConfig

Kind: singleton · Wave: W4 · Priority: P3 · Status: missing

Push notifications: the selected provider (`guardian`, `sns`, `direct`) and the APNs / SNS / FCM / FCM v1 credentials for a custom app.

- **Props:** `provider`, `apns?` (`bundleId`, `p12`, `sandbox`), `sns?` (AWS keys write-only, region, platform ARNs), `fcm?` (`serverKey`), `fcmv1?` (`serverCredentials`)
- **Replacement:** none (every prop updates in place)
- **Attributes:** same fields as observed (secrets never read back)
- **Lifecycle:** `getApns` (read/capture APNs) · `getPnProviders` (read/capture selected provider) · `getSns` (read/capture SNS) · `patchApns` (update APNs) · `patchFcm` (update FCM (write-only, no GET)) · `patchFcmv1` (update FCM v1 (write-only, no GET)) · `patchSns` (update SNS) · `putApns` (restore APNs) · `putFcm` (replace FCM) · `putFcmv1` (replace FCM v1) · `putPnProviders` (update/restore selected provider) · `putSns` (restore SNS)
- **Reconcile:** `putPnProviders`; per configured block `patchApns` / `patchSns` / `patchFcm` / `patchFcmv1` (FCM and FCM v1 have no GET: always sent when set)
- **Delete:** restore the value captured on first reconcile; never resets to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** limited — `provider: guardian` is testable; custom apps need APNs/FCM credentials (gate)

## Bindings

Enrollment reads/deletes and enrollment tickets (send a user an MFA enrollment link) are end-user operations.
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.DeleteGuardianEnrollment` | `deleteEnrollmentsById` | tenant | delete:guardian_enrollments | missing |
| `Auth0.GetGuardianEnrollment` | `getEnrollmentsById` | tenant | read:guardian_enrollments | missing |
| `Auth0.CreateGuardianEnrollmentTicket` | `postTicket` | tenant | create:guardian_enrollment_tickets | missing |

## Event sources

None.

## Testability

Factor toggles, policy, config, OTP settings: yes (paid factors during the trial). Duo/APNs/FCM: need vendor credentials (gate).

## Priority

P1 (GuardianFactor, GuardianPolicy), P2–P3 (the rest). Wave W4.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `deleteEnrollmentsById` |  | `DELETE /guardian/enrollments/{id}` | delete:guardian_enrollments | binding | DeleteGuardianEnrollment |  |
| `getApns` |  | `GET /guardian/factors/push-notification/providers/apns` | read:guardian_factors | resource-lifecycle | GuardianPushConfig | read/capture APNs |
| `getEmailFactorSettings` |  | `GET /guardian/factors/email/settings` | read:guardian_factors | resource-lifecycle | GuardianEmailConfig | read/capture |
| `getEnrollmentsById` |  | `GET /guardian/enrollments/{id}` | read:guardian_enrollments | binding | GetGuardianEnrollment |  |
| `getFactorDuoSettings` |  | `GET /guardian/factors/duo/settings` | read:guardian_factors | resource-lifecycle | GuardianDuoConfig | read/capture |
| `getFactorPhoneTemplates` |  | `GET /guardian/factors/phone/templates` | read:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `getFactors` |  | `GET /guardian/factors` | read:guardian_factors | resource-lifecycle | GuardianFactor | read/capture |
| `getFactorSmsTemplates` |  | `GET /guardian/factors/sms/templates` | read:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `getGuardianPhoneProviders` |  | `GET /guardian/factors/phone/selected-provider` | read:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `getGuardianSettings` |  | `GET /guardian/settings` | read:tenant_settings | resource-lifecycle | GuardianConfig | read/capture |
| `getMessageTypes` |  | `GET /guardian/factors/phone/message-types` | read:guardian_factors | resource-lifecycle | GuardianPhoneConfig | read/capture message types |
| `getPhoneFactorSettings` |  | `GET /guardian/factors/phone/settings` | read:guardian_factors | resource-lifecycle | GuardianPhoneConfig | read/capture |
| `getPhoneTwilioFactorProvider` |  | `GET /guardian/factors/phone/providers/twilio` | read:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `getPnProviders` |  | `GET /guardian/factors/push-notification/selected-provider` | read:guardian_factors | resource-lifecycle | GuardianPushConfig | read/capture selected provider |
| `getPolicies` |  | `GET /guardian/policies` | read:mfa_policies | resource-lifecycle | GuardianPolicy | read/capture |
| `getSmsProviders` |  | `GET /guardian/factors/sms/selected-provider` | read:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `getSmsTwilioFactorProvider` |  | `GET /guardian/factors/sms/providers/twilio` | read:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `getSns` |  | `GET /guardian/factors/push-notification/providers/sns` | read:guardian_factors | resource-lifecycle | GuardianPushConfig | read/capture SNS |
| `patchApns` |  | `PATCH /guardian/factors/push-notification/providers/apns` | update:guardian_factors | resource-lifecycle | GuardianPushConfig | update APNs |
| `patchFactorDuoSettings` |  | `PATCH /guardian/factors/duo/settings` | update:guardian_factors | resource-lifecycle | GuardianDuoConfig | update |
| `patchFcm` |  | `PATCH /guardian/factors/push-notification/providers/fcm` | update:guardian_factors | resource-lifecycle | GuardianPushConfig | update FCM (write-only, no GET) |
| `patchFcmv1` |  | `PATCH /guardian/factors/push-notification/providers/fcmv1` | update:guardian_factors | resource-lifecycle | GuardianPushConfig | update FCM v1 (write-only, no GET) |
| `patchSns` |  | `PATCH /guardian/factors/push-notification/providers/sns` | update:guardian_factors | resource-lifecycle | GuardianPushConfig | update SNS |
| `postTicket` |  | `POST /guardian/enrollments/ticket` | create:guardian_enrollment_tickets | binding | CreateGuardianEnrollmentTicket |  |
| `putApns` |  | `PUT /guardian/factors/push-notification/providers/apns` | update:guardian_factors | resource-lifecycle | GuardianPushConfig | restore APNs |
| `putFactorDuoSettings` |  | `PUT /guardian/factors/duo/settings` | update:guardian_factors | resource-lifecycle | GuardianDuoConfig | restore |
| `putFactorPhoneTemplates` |  | `PUT /guardian/factors/phone/templates` | update:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `putFactorsByName` |  | `PUT /guardian/factors/{name}` | update:guardian_factors | resource-lifecycle | GuardianFactor | update/restore |
| `putFactorSmsTemplates` |  | `PUT /guardian/factors/sms/templates` | update:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `putFcm` |  | `PUT /guardian/factors/push-notification/providers/fcm` | update:guardian_factors | resource-lifecycle | GuardianPushConfig | replace FCM |
| `putFcmv1` |  | `PUT /guardian/factors/push-notification/providers/fcmv1` | update:guardian_factors | resource-lifecycle | GuardianPushConfig | replace FCM v1 |
| `putMessageTypes` |  | `PUT /guardian/factors/phone/message-types` | update:guardian_factors | resource-lifecycle | GuardianPhoneConfig | update/restore message types |
| `putPhoneProviders` |  | `PUT /guardian/factors/phone/selected-provider` | update:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `putPnProviders` |  | `PUT /guardian/factors/push-notification/selected-provider` | update:guardian_factors | resource-lifecycle | GuardianPushConfig | update/restore selected provider |
| `putPolicies` |  | `PUT /guardian/policies` | update:mfa_policies | resource-lifecycle | GuardianPolicy | update/restore |
| `putSmsProviders` |  | `PUT /guardian/factors/sms/selected-provider` | update:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `putSmsTwilioFactorProvider` |  | `PUT /guardian/factors/sms/providers/twilio` | update:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `putSns` |  | `PUT /guardian/factors/push-notification/providers/sns` | update:guardian_factors | resource-lifecycle | GuardianPushConfig | restore SNS |
| `putTwilio` |  | `PUT /guardian/factors/phone/providers/twilio` | update:guardian_factors | internal |  | deprecated: legacy Guardian SMS/phone provider settings (GET -> 403 legacy_mfa_phone_provider_not_allowed); tenant phone providers and templates (Auth0.PhoneProvider, Auth0.PhoneTemplate) replace them |
| `setEmailFactorSettings` |  | `PUT /guardian/factors/email/settings` | update:guardian_factors | resource-lifecycle | GuardianEmailConfig | update/restore |
| `setGuardianSettings` |  | `PUT /guardian/settings` | update:tenant_settings | resource-lifecycle | GuardianConfig | update/restore |
| `setPhoneFactorSettings` |  | `PUT /guardian/factors/phone/settings` | update:guardian_factors | resource-lifecycle | GuardianPhoneConfig | update/restore |
<!-- operations:end -->
