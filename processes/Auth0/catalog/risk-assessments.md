# Auth0 catalog: Risk assessments

Management API tag `risk-assessments`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Account-takeover risk assessment: whether assessors run on login, and how long the new-device assessor remembers a device.

## Resources

### Auth0.RiskAssessment

Kind: singleton · Wave: W4 · Priority: P2 · Status: missing

- **Props:** `enabled`, `newDevice?` (`rememberFor` days)
- **Replacement:** none (every prop updates in place)
- **Attributes:** same
- **Lifecycle:** `getNewDevice` (read/capture new-device assessor) · `getRiskAssessmentsSettings` (read/capture) · `patchNewDevice` (update/restore new-device assessor) · `updateRiskAssessmentsSettings` (update/restore)
- **Reconcile:** `getRiskAssessmentsSettings` + `getNewDevice` (capture) → `updateRiskAssessmentsSettings` + `patchNewDevice`
- **Delete:** restore the value captured on first reconcile (the pre-stack value), never a guessed default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes (GETs answer 200 on the trial, probe); label `auth0:tenant`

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
| `getNewDevice` |  | `GET /risk-assessments/settings/new-device` | read:attack_protection | resource-lifecycle | RiskAssessment | read/capture new-device assessor |
| `getRiskAssessmentsSettings` |  | `GET /risk-assessments/settings` | read:attack_protection | resource-lifecycle | RiskAssessment | read/capture |
| `patchNewDevice` |  | `PATCH /risk-assessments/settings/new-device` | update:attack_protection | resource-lifecycle | RiskAssessment | update/restore new-device assessor |
| `updateRiskAssessmentsSettings` |  | `PATCH /risk-assessments/settings` | update:attack_protection | resource-lifecycle | RiskAssessment | update/restore |
<!-- operations:end -->
