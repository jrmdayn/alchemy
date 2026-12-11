# Auth0 catalog: Attack Protection

Management API tag `attack-protection`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Tenant-wide protection settings, one singleton per endpoint. Each is its own resource so a stack can own one without owning the others.

## Resources

### Auth0.BotDetection

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

Bot detection level, challenge policies, allowlist.

- **Props:** `level` (`low`/`medium`/`high`), `challengePasswordPolicy`, `challengePasswordlessPolicy`, `challengePasswordResetPolicy`, `allowlist`, `monitoringModeEnabled`
- **Replacement:** none (every prop updates in place)
- **Attributes:** the same fields, as returned
- **Lifecycle:** `getBotDetection` (read/capture) · `patchBotDetection` (update/restore)
- **Delete:** restore the value captured on first reconcile (`PATCH` with the captured body); never returns to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton: no ownership marker; the first reconcile captures the pre-existing value into the output
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes — plan-gated (Attack Protection), run during the trial; label `auth0:tenant`

### Auth0.BreachedPasswordDetection

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

Breached password detection.

- **Props:** `enabled`, `shields`, `adminNotificationFrequency`, `method` (`standard`/`enhanced`), `stage`
- **Replacement:** none (every prop updates in place)
- **Attributes:** the same fields, as returned
- **Lifecycle:** `getBreachedPasswordDetection` (read/capture) · `patchBreachedPasswordDetection` (update/restore)
- **Delete:** restore the value captured on first reconcile (`PATCH` with the captured body); never returns to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton: no ownership marker; the first reconcile captures the pre-existing value into the output
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes — plan-gated (enhanced method and some shields), run during the trial; label `auth0:tenant`

### Auth0.BruteForceProtection

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

Brute-force protection.

- **Props:** `enabled`, `shields`, `allowlist`, `mode`, `formSubmissionMode`, `maxAttempts`
- **Replacement:** none (every prop updates in place)
- **Attributes:** the same fields, as returned
- **Lifecycle:** `getBruteForceProtection` (read/capture) · `patchBruteForceProtection` (update/restore)
- **Delete:** restore the value captured on first reconcile (`PATCH` with the captured body); never returns to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton: no ownership marker; the first reconcile captures the pre-existing value into the output
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes — capture, change, restore; label `auth0:tenant`

### Auth0.Captcha

Kind: singleton · Wave: W4 · Priority: P2 · Status: missing

Captcha provider selection and provider settings.

- **Props:** `activeProviderId`, one block per provider (`recaptchaV2`, `recaptchaEnterprise`, `hcaptcha`, `friendlyCaptcha`, `arkose`, `authChallenge`, `simpleCaptcha`); provider secrets are write-only (`Redacted`), GET returns site keys only
- **Replacement:** none (every prop updates in place)
- **Attributes:** the same fields, as returned
- **Lifecycle:** `getCaptcha` (read/capture) · `patchCaptcha` (update/restore)
- **Delete:** restore the value captured on first reconcile (`PATCH` with the captured body); never returns to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton: no ownership marker; the first reconcile captures the pre-existing value into the output
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes for `auth_challenge`/`simple_captcha` (no third-party keys); plan-gated, run during the trial; label `auth0:tenant`

### Auth0.PhoneProviderProtection

Kind: singleton · Wave: W4 · Priority: P2 · Status: missing

Phone provider (toll fraud) protection.

- **Props:** `type`
- **Replacement:** none (every prop updates in place)
- **Attributes:** the same fields, as returned
- **Lifecycle:** `getPhoneProviderProtection` (read/capture) · `patchPhoneProviderProtection` (update/restore)
- **Delete:** restore the value captured on first reconcile (`PATCH` with the captured body); never returns to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton: no ownership marker; the first reconcile captures the pre-existing value into the output
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes — capture, change, restore; label `auth0:tenant`

### Auth0.SuspiciousIpThrottling

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

Suspicious IP throttling.

- **Props:** `enabled`, `shields`, `allowlist`, `stage`
- **Replacement:** none (every prop updates in place)
- **Attributes:** the same fields, as returned
- **Lifecycle:** `getSuspiciousIpThrottling` (read/capture) · `patchSuspiciousIpThrottling` (update/restore)
- **Delete:** restore the value captured on first reconcile (`PATCH` with the captured body); never returns to Auth0 defaults unless the capture was the default
- **Ownership:** tenant singleton: no ownership marker; the first reconcile captures the pre-existing value into the output
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes — plan-gated, run during the trial; label `auth0:tenant`

## Bindings

None.

## Event sources

None.

## Testability

All GETs answer 200 on the trial tenant (probe). Writes to be verified in the wave; the paid parts must run before the trial ends.

## Priority

P1, wave W4 (before the trial ends).

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `getBotDetection` |  | `GET /attack-protection/bot-detection` | read:attack_protection | resource-lifecycle | BotDetection | read/capture |
| `getBreachedPasswordDetection` |  | `GET /attack-protection/breached-password-detection` | read:attack_protection | resource-lifecycle | BreachedPasswordDetection | read/capture |
| `getBruteForceProtection` |  | `GET /attack-protection/brute-force-protection` | read:attack_protection | resource-lifecycle | BruteForceProtection | read/capture |
| `getCaptcha` |  | `GET /attack-protection/captcha` | read:attack_protection | resource-lifecycle | Captcha | read/capture |
| `getPhoneProviderProtection` |  | `GET /attack-protection/phone-provider-protection` | read:attack_protection | resource-lifecycle | PhoneProviderProtection | read/capture |
| `getSuspiciousIpThrottling` |  | `GET /attack-protection/suspicious-ip-throttling` | read:attack_protection | resource-lifecycle | SuspiciousIpThrottling | read/capture |
| `patchBotDetection` |  | `PATCH /attack-protection/bot-detection` | update:attack_protection | resource-lifecycle | BotDetection | update/restore |
| `patchBreachedPasswordDetection` |  | `PATCH /attack-protection/breached-password-detection` | update:attack_protection | resource-lifecycle | BreachedPasswordDetection | update/restore |
| `patchBruteForceProtection` |  | `PATCH /attack-protection/brute-force-protection` | update:attack_protection | resource-lifecycle | BruteForceProtection | update/restore |
| `patchCaptcha` |  | `PATCH /attack-protection/captcha` | update:attack_protection | resource-lifecycle | Captcha | update/restore |
| `patchPhoneProviderProtection` |  | `PATCH /attack-protection/phone-provider-protection` | update:attack_protection | resource-lifecycle | PhoneProviderProtection | update/restore |
| `patchSuspiciousIpThrottling` |  | `PATCH /attack-protection/suspicious-ip-throttling` | update:attack_protection | resource-lifecycle | SuspiciousIpThrottling | update/restore |
<!-- operations:end -->
