# Auth0 catalog: Experimentation (Early Access)

Management API tag `experimentation`. Distilled: `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Experiment Center: feature flags with variations, user segments, and experiments that ramp a flag across an authentication flow. Early Access, not enabled on the test tenant.

## Resources

### Auth0.FeatureFlag

Kind: resource · Wave: — · Priority: P3 · Status: blocked: vendor approval (Early Access) — GET /experimentation/feature-flags → 403 feature_not_entitled 'Experiment Center feature is not enabled for this tenant.'

- **Props:** `name`, `parameters`, `status?`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `featureFlagId` + props
- **Lifecycle:** `createFeatureFlag` (create) · `deleteFeatureFlag` (delete) · `getFeatureFlag` (read) · `getFeatureFlags` (list) · `updateFeatureFlag` (update)
- **Ownership:** name prefix
- **`list`:** `getFeatureFlags` by name shape
- **nuke:** none of its own (variations and experiments go first)
- **Testability:** no — 403 `feature_not_entitled` "Experiment Center feature is not enabled for this tenant." (probe)

### Auth0.FeatureFlagVariation

Kind: resource · Wave: — · Priority: P3 · Status: blocked: vendor approval (Early Access) — Experiment Center (feature_not_entitled)

- **Props:** `featureFlag`, `name`, `overrides`
- **Replacement:** `featureFlag`
- **Attributes:** `variationId`
- **Lifecycle:** `createVariation` (create) · `deleteVariation` (delete) · `getVariation` (read) · `getVariations` (list) · `updateVariation` (update)
- **Ownership:** inherits the flag
- **`list`:** per owned flag
- **nuke:** `dependsOn: ["Auth0.FeatureFlag"]`
- **Testability:** no — 403 `feature_not_entitled` "Experiment Center feature is not enabled for this tenant." (probe)

### Auth0.Segment

Kind: resource · Wave: — · Priority: P3 · Status: blocked: vendor approval (Early Access) — GET /experimentation/segments → 403 feature_not_entitled 'Experiment Center feature is not enabled for this tenant.'

- **Props:** `name`, `rules`, `status?`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `segmentId`
- **Lifecycle:** `createSegment` (create) · `deleteSegment` (delete) · `getSegment` (read) · `getSegments` (list) · `updateSegment` (update)
- **Ownership:** name prefix
- **`list`:** `getSegments` by name shape
- **nuke:** none
- **Testability:** no — 403 `feature_not_entitled` "Experiment Center feature is not enabled for this tenant." (probe)

### Auth0.Experiment

Kind: resource · Wave: — · Priority: P3 · Status: blocked: vendor approval (Early Access) — GET /experimentation/experiments → 403 feature_not_entitled 'Experiment Center feature is not enabled for this tenant.'

- **Props:** `name`, `featureFlag`, `authenticationFlow`, `allocationStrategy`, `status?`
- **Replacement:** `featureFlag`, `allocationStrategy`
- **Attributes:** `experimentId`, `status`
- **Lifecycle:** `createExperiment` (create) · `deleteExperiment` (delete) · `getExperiment` (read) · `getExperiments` (list) · `updateExperiment` (update)
- **Ownership:** name prefix
- **`list`:** `getExperiments` by name shape
- **nuke:** `dependsOn: ["Auth0.FeatureFlag", "Auth0.Segment"]`
- **Testability:** no — 403 `feature_not_entitled` "Experiment Center feature is not enabled for this tenant." (probe)

## Bindings

`AdvanceExperimentRamp` raises an experiment's traffic level from a runtime (blocked with the feature).
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.AdvanceExperimentRamp` | `advanceExperimentRamp` | Experiment | update:experimentation | blocked: vendor approval (Early Access) — Experiment Center (feature_not_entitled) (EA) |

## Event sources

None.

## Testability

Blocked: vendor approval (Early Access). Request: enable Experiment Center on the test tenant.

## Priority

P3.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `advanceExperimentRamp` | EA | `POST /experimentation/experiments/{id}/advance-ramp` | update:experimentation | binding | AdvanceExperimentRamp |  |
| `createExperiment` | EA | `POST /experimentation/experiments` | create:experimentation | resource-lifecycle | Experiment | create |
| `createFeatureFlag` | EA | `POST /experimentation/feature-flags` | create:experimentation | resource-lifecycle | FeatureFlag | create |
| `createSegment` | EA | `POST /experimentation/segments` | create:experimentation | resource-lifecycle | Segment | create |
| `createVariation` | EA | `POST /experimentation/feature-flags/{id}/variations` | create:experimentation | resource-lifecycle | FeatureFlagVariation | create |
| `deleteExperiment` | EA | `DELETE /experimentation/experiments/{id}` | delete:experimentation | resource-lifecycle | Experiment | delete |
| `deleteFeatureFlag` | EA | `DELETE /experimentation/feature-flags/{id}` | delete:experimentation | resource-lifecycle | FeatureFlag | delete |
| `deleteSegment` | EA | `DELETE /experimentation/segments/{id}` | delete:experimentation | resource-lifecycle | Segment | delete |
| `deleteVariation` | EA | `DELETE /experimentation/feature-flags/{id}/variations/{vid}` | delete:experimentation | resource-lifecycle | FeatureFlagVariation | delete |
| `getExperiment` | EA | `GET /experimentation/experiments/{id}` | read:experimentation | resource-lifecycle | Experiment | read |
| `getExperiments` | EA | `GET /experimentation/experiments` | read:experimentation | resource-lifecycle | Experiment | list |
| `getFeatureFlag` | EA | `GET /experimentation/feature-flags/{id}` | read:experimentation | resource-lifecycle | FeatureFlag | read |
| `getFeatureFlags` | EA | `GET /experimentation/feature-flags` | read:experimentation | resource-lifecycle | FeatureFlag | list |
| `getSegment` | EA | `GET /experimentation/segments/{id}` | read:experimentation | resource-lifecycle | Segment | read |
| `getSegments` | EA | `GET /experimentation/segments` | read:experimentation | resource-lifecycle | Segment | list |
| `getVariation` | EA | `GET /experimentation/feature-flags/{id}/variations/{vid}` | read:experimentation | resource-lifecycle | FeatureFlagVariation | read |
| `getVariations` | EA | `GET /experimentation/feature-flags/{id}/variations` | read:experimentation | resource-lifecycle | FeatureFlagVariation | list |
| `updateExperiment` | EA | `PATCH /experimentation/experiments/{id}` | update:experimentation | resource-lifecycle | Experiment | update |
| `updateFeatureFlag` | EA | `PATCH /experimentation/feature-flags/{id}` | update:experimentation | resource-lifecycle | FeatureFlag | update |
| `updateSegment` | EA | `PATCH /experimentation/segments/{id}` | update:experimentation | resource-lifecycle | Segment | update |
| `updateVariation` | EA | `PATCH /experimentation/feature-flags/{id}/variations/{vid}` | update:experimentation | resource-lifecycle | FeatureFlagVariation | update |
| `validateExperiment` | EA | `POST /experimentation/experiments/{id}/validate` | read:experimentation | internal |  | pre-flight validation; reconcile surfaces the same errors from create/update |
<!-- operations:end -->
