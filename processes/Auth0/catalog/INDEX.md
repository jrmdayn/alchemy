Skill: caccfd411038a758718ccee217713dc2237c7ca4

# Auth0 catalog index

The order book for `@alchemy.run/auth0`: one row per resource, binding, runtime form, event source, workflow engine, example and docs page. Decisions that apply to every row are in [README.md](README.md); each area file (`<area>.md`) has the design of its rows and the table of its operations. The counts and rows below are generated from [operations.json](operations.json) by `node scripts/audit-auth0-service.ts --write`; edit the JSON, not the tables.

Statuses: `missing` (to build), `implemented` (built, not live-tested), `tested` (live test passes), `blocked: <exact reason>` (cannot be built or tested yet), `out-of-scope: <reason>`.

## Counts

<!-- counts:start -->
Rows: 267. missing: 228 · implemented: 2 · tested: 14 · blocked: 12 · out-of-scope: 11

| Kind | missing | implemented | tested | blocked | out-of-scope |
| --- | --- | --- | --- | --- | --- |
| scaffold | 0 | 0 | 3 | 0 | 0 |
| runtime | 0 | 1 | 4 | 0 | 0 |
| singleton | 29 | 0 | 0 | 1 | 0 |
| resource | 24 | 0 | 6 | 9 | 0 |
| event-source | 3 | 0 | 1 | 0 | 0 |
| binding | 137 | 0 | 0 | 1 | 0 |
| bindings-module | 1 | 0 | 0 | 1 | 0 |
| workflow-engine | 0 | 0 | 0 | 0 | 1 |
| example | 7 | 0 | 0 | 0 | 0 |
| docs | 22 | 1 | 0 | 0 | 0 |
| distilled | 5 | 0 | 0 | 0 | 0 |
| out-of-scope | 0 | 0 | 0 | 0 | 10 |
<!-- counts:end -->

## Wave plan

The test tenant's trial ends around **2027-01-02**; it then drops to the Free plan, and plan-gated features can no longer be tested live. Waves marked **before the trial ends** must be implemented and pass their live tests before that date. Later waves need only the Free plan.

| Wave | Content | Before the trial ends |
| --- | --- | --- |
| W0 | Scaffold: package, `Auth0Auth`, `Credentials` (`tested`) | done |
| W1 | Foundation: Client, ClientGrant, ResourceServer, Role, Connection, Organization; distilled pagination traits and the not-found tags these hit | no (Free plan), but it blocks W2–W5a: run it first |
| W2 | Runtime: `Auth0.Action` (effectful and async forms, trigger binding, `InferEnv`, bundle), ActionModule (EA), `Auth0Bindings` keyed path | **yes** |
| W3 | Streams: LogStream, EventStream, `LogStreamEventSource`, `EventStreamEventSource`, `EventSubscription` (with distilled SSE), event-stream bindings | **yes** |
| W4 | Tenant singletons: Tenant, Branding, BrandingTheme, Prompt, PromptCustomText, attack protection (6), RiskAssessment, SupplementalSignalConfig, Guardian (7), EmailProvider, EmailTemplate, PhoneProvider, PhoneTemplate | **yes** (attack protection, Guardian push/phone/Duo and phone providers are plan-gated) |
| W5a | Plan-gated long tail: CustomDomain, DefaultCustomDomain, UniversalLoginTemplate, PromptPartial, PromptRendering, NetworkAcl, SelfServiceProfile (+ custom text), TokenExchangeProfile, SCIM configuration and token, directory provisioning, EncryptionKey (gated) | **yes** |
| W5b | Free-plan long tail: Form, Flow, FlowVaultConnection, Organization sub-resources, ClientCredential, CimdClient, ConnectionKey, ConnectionProfile, ClientProfile (EA), RateLimitPolicy (EA), UserAttributeProfile (EA) | no |
| W6a | End-user bindings: users, sessions, refresh tokens, grants, device credentials, tickets, jobs, user blocks | no |
| W6b | Access bindings: organizations (members, invitations, roles), roles, groups, self-service SSO tickets | no |
| W6c | Operational bindings: keys, logs, stats, anomaly, Guardian enrollments, connections, flows executions, actions, clients; Authentication API bindings (`VerifyAccessToken`, `GetAccessToken`, `GetUserInfo`) with the distilled Authentication API module | no |
| W7 | Examples | no |
| W8 | Docs to the hub standard, generated reference | no |

Order: W1 → W2 → (W3, W4, W5a in parallel, one distilled patch owner at a time) → W5b → W6a/b/c → W7 → W8. Blocked rows have no wave (`—`); they move to a wave when the blocker is lifted (the request for each is in its area file and in README "Open decisions").

## Rows

<!-- rows:start -->
| Kind | Name | Area | Status | Wave | Notes |
| --- | --- | --- | --- | --- | --- |
| scaffold | @alchemy.run/auth0 package (package.json, Contributions, Providers.ts, registration) | — | tested | W0 | test/Auth0/Credentials.test.ts |
| scaffold | Auth0.Auth0Auth (AuthProvider, profile fields, CI env vars) | — | tested | W0 | test/Auth0/Credentials.test.ts |
| scaffold | Auth0.Credentials (fromAuthProvider, client-credentials token cache) | — | tested | W0 | test/Auth0/Credentials.test.ts |
| runtime | Action HostBinding contract + ActionBundle (CJS bundle, effect as a dependency) + Bootstrap | actions | implemented | W2 | HostBinding env → secrets is untested until the first binding (Auth0Bindings) |
| runtime | Auth0.Action | actions | tested | W2 | P0; runtime (effectful + async); binds itself to trigger-bound triggers; ownership: name prefix, never installed integrations; both forms tested (W2): effect@4 is an Action npm dependency, the bundle stays under 100 KB |
| runtime | Auth0.Action — async form (main → plain handler file, env → secrets) | actions | tested | W2 | fixture on the credentials-exchange trigger |
| runtime | Auth0.Action — effectful form (Platform, main: import.meta.url, onExecute<Trigger> handlers) | actions | tested | W2 | effect shipped as an Action npm dependency, not bundled; fixture on the credentials-exchange trigger |
| runtime | Auth0.InferEnv (types event.secrets for the async form) | actions | tested | W2 |  |
| singleton | Auth0.BotDetection | attack-protection | missing | W4 | P1; capture-and-restore; plan-gated: run before the trial ends (~2027-01-02) |
| singleton | Auth0.BreachedPasswordDetection | attack-protection | missing | W4 | P1; capture-and-restore; plan-gated: run before the trial ends (~2027-01-02) |
| singleton | Auth0.BruteForceProtection | attack-protection | missing | W4 | P1; capture-and-restore |
| singleton | Auth0.Captcha | attack-protection | missing | W4 | P2; capture-and-restore; provider secrets write-only; plan-gated: run before the trial ends (~2027-01-02) |
| singleton | Auth0.PhoneProviderProtection | attack-protection | missing | W4 | P2; capture-and-restore; plan-gated: run before the trial ends (~2027-01-02) |
| singleton | Auth0.SuspiciousIpThrottling | attack-protection | missing | W4 | P1; capture-and-restore; plan-gated: run before the trial ends (~2027-01-02) |
| singleton | Auth0.Branding | branding | missing | W4 | P1; capture-and-restore; label auth0:tenant |
| singleton | Auth0.BrandingTheme | branding | missing | W4 | P2; one theme per tenant (create 409 when one exists): observe getDefaultBrandingTheme, adopt only with --adopt |
| singleton | Auth0.PhoneProvider | branding | missing | W4 | P2; one provider per tenant; credentials write-only |
| singleton | Auth0.PhoneTemplate | branding | missing | W4 | P2; keyed by type; 4 built-in types exist: delete resets them (resetPhoneTemplate) |
| singleton | Auth0.UniversalLoginTemplate | branding | missing | W5a | P2; needs a custom domain (403 operation_not_supported 'This feature requires at least one custom domain to be configured for the tenant.') |
| singleton | Auth0.DefaultCustomDomain | custom-domains | missing | W5a | P2; capture-and-restore; needs a verified CustomDomain |
| singleton | Auth0.EmailTemplate | email-templates | missing | W4 | P2; keyed by template name (replace on change); no delete API: delete restores the captured template or disables it |
| singleton | Auth0.EmailProvider | emails | missing | W4 | P1; one per tenant; delete removes it only when it was absent before create, else restores |
| singleton | Auth0.GuardianConfig | guardian | missing | W4 | P2; remember-browser + MFA session timeouts; capture-and-restore |
| singleton | Auth0.GuardianDuoConfig | guardian | missing | W4 | P3; secret key write-only; plan-gated: run before the trial ends (~2027-01-02) |
| singleton | Auth0.GuardianEmailConfig | guardian | missing | W4 | P2; OTP length/expiry; capture-and-restore |
| singleton | Auth0.GuardianFactor | guardian | missing | W4 | P1; keyed by factor name; capture-and-restore enabled flag; plan-gated: run before the trial ends (~2027-01-02) for push/duo |
| singleton | Auth0.GuardianPhoneConfig | guardian | missing | W4 | P2; OTP length/expiry + message types; capture-and-restore |
| singleton | Auth0.GuardianPolicy | guardian | missing | W4 | P1; capture-and-restore |
| singleton | Auth0.GuardianPushConfig | guardian | missing | W4 | P3; selected provider + APNs/SNS/FCM credentials (write-only); plan-gated: run before the trial ends (~2027-01-02) |
| singleton | Auth0.CustomSigningKeySet | keys | blocked: vendor approval — GET /keys/custom-signing → 403 feature_not_enabled 'This feature is not enabled for this tenant.' | — | P3 |
| singleton | Auth0.Prompt | prompts | missing | W4 | P1; capture-and-restore; label auth0:tenant |
| singleton | Auth0.PromptCustomText | prompts | missing | W4 | P1; keyed by (prompt, language); replace on either; delete restores the captured text |
| singleton | Auth0.PromptPartial | prompts | missing | W5a | P3; keyed by prompt; needs a custom domain + page template |
| singleton | Auth0.PromptRendering | prompts | missing | W5a | P3; keyed by (prompt, screen); ACUL; PATCH declares 402; plan-gated: run before the trial ends (~2027-01-02) |
| singleton | Auth0.RiskAssessment | risk-assessments | missing | W4 | P2; settings + new-device assessor; capture-and-restore; plan-gated: run before the trial ends (~2027-01-02) (Adaptive MFA) |
| singleton | Auth0.SelfServiceProfileCustomText | self-service-profiles | missing | W5a | P3; keyed by (profile, language, page); restore on delete |
| singleton | Auth0.SupplementalSignalConfig | supplemental-signals | missing | W4 | P3; EA: GET /supplemental-signals answers 200; probe update in the wave |
| singleton | Auth0.Tenant | tenants | missing | W4 | P1; capture-and-restore; label auth0:tenant |
| resource | Auth0.ActionModule | actions | missing | W2 | P2; EA: GET /actions/modules answers 200 on the test tenant; probe create in the wave, else blocked: vendor approval |
| resource | Auth0.Agent | agents | blocked: vendor approval (Early Access) — GET /agents → 403 insufficient_scope 'Insufficient scope, expected any of: read:agents' (the scope cannot be granted until EA is enabled) | — | P3 |
| resource | Auth0.ClientGrant | client-grants | tested | W1 | P0; replace on client_id/audience/subject_type/default_for; ownership: owned client or owned audience; never is_system or the credentials' own grant; Management API grants only for Alchemy-managed clients |
| resource | Auth0.ClientProfile | client-profiles | missing | W5b | P3; EA: GET answers 200; one profile per tenant (409 on a second) |
| resource | Auth0.CimdClient | clients | missing | W5b | P3; needs Tenant.client_id_metadata_document_supported; identity = metadata document URL |
| resource | Auth0.Client | clients | tested | W1 | P0; ownership: client_metadata markers; never lists the global client, Default App or the credentials' own client |
| resource | Auth0.ClientCredential | clients | missing | W5b | P2; public key / certificate on a Client; replace on everything but expires_at; fixture PEMs checked in |
| resource | Auth0.ConnectionProfile | connection-profiles | missing | W5b | P3; ownership: name prefix |
| resource | Auth0.Connection | connections | tested | W1 | P0; + enabled clients; replace on name/strategy; ownership: metadata markers; never the default database or social connections |
| resource | Auth0.ConnectionDirectoryProvisioning | connections | missing | W5a | P3; child of a Google Workspace/Okta Connection; + synchronized groups; plan-gated: run before the trial ends (~2027-01-02) |
| resource | Auth0.ConnectionKey | connections | missing | W5b | P3; provisions signing/encryption keys on okta/oidc/samlp connections; no delete API (delete forgets) |
| resource | Auth0.ConnectionScimConfiguration | connections | missing | W5a | P2; child of an enterprise Connection; plan-gated: run before the trial ends (~2027-01-02) |
| resource | Auth0.ConnectionScimToken | connections | missing | W5a | P2; secret token returned once; replace on scopes/token_lifetime |
| resource | Auth0.CustomDomain | custom-domains | missing | W5a | P1; replace on domain/type/verification_method; ownership: domain_metadata markers; test needs a Cloudflare DNS record in the test zone; plan-gated: run before the trial ends (~2027-01-02) |
| resource | Auth0.EventStream | event-streams | missing | W3 | P1; replace on destination type (eventbridge cannot be patched); ownership: name prefix; plan-gated: run before the trial ends (~2027-01-02) |
| resource | Auth0.Experiment | experimentation | blocked: vendor approval (Early Access) — GET /experimentation/experiments → 403 feature_not_entitled 'Experiment Center feature is not enabled for this tenant.' | — | P3 |
| resource | Auth0.FeatureFlag | experimentation | blocked: vendor approval (Early Access) — GET /experimentation/feature-flags → 403 feature_not_entitled 'Experiment Center feature is not enabled for this tenant.' | — | P3 |
| resource | Auth0.FeatureFlagVariation | experimentation | blocked: vendor approval (Early Access) — Experiment Center (feature_not_entitled) | — | P3 |
| resource | Auth0.Segment | experimentation | blocked: vendor approval (Early Access) — GET /experimentation/segments → 403 feature_not_entitled 'Experiment Center feature is not enabled for this tenant.' | — | P3 |
| resource | Auth0.Flow | flows | missing | W5b | P2; ownership: name prefix; nuke before FlowVaultConnection |
| resource | Auth0.FlowVaultConnection | flows | missing | W5b | P2; replace on app_id; setup secrets write-only |
| resource | Auth0.Form | forms | missing | W5b | P2; ownership: name prefix; nuke before Flow |
| resource | Auth0.EncryptionKey | keys | missing | W5a | P3; BYOK customer root key; changes the tenant key hierarchy: gate behind AUTH0_TEST_BYOK=1; list returns [] (never the tenant's own keys); plan-gated: run before the trial ends (~2027-01-02) |
| resource | Auth0.NetworkAclKey | keys | blocked: payment (Enterprise) + Early Access — GET /keys/network-acls → 403 insufficient_entitlement 'Please upgrade your subscription to enable Network ACL Management.' | — | P3 |
| resource | Auth0.LogStream | log-streams | missing | W3 | P1; replace on type; ownership: name prefix; plan-gated: run before the trial ends (~2027-01-02) |
| resource | Auth0.NetworkAcl | network-acls | missing | W5a | P2; ownership: description prefix (no name or metadata); plan-gated: run before the trial ends (~2027-01-02) |
| resource | Auth0.Organization | organizations | tested | W1 | P0; + enabled connections; ownership: metadata markers |
| resource | Auth0.OrganizationClient | organizations | missing | W5b | P3; EA, not probed: probe in the wave |
| resource | Auth0.OrganizationClientGrant | organizations | missing | W5b | P2; existence-only association (organization, client grant) |
| resource | Auth0.OrganizationDiscoveryDomain | organizations | missing | W5b | P2; replace on domain; verification needs a DNS TXT record (Cloudflare test zone) |
| resource | Auth0.Portal | portals | blocked: vendor approval (Early Access) — GET /portals → 403 feature_not_enabled 'This feature is not enabled for this tenant.' | — | P3 |
| resource | Auth0.RateLimitPolicy | rate-limit-policies | missing | W5b | P3; EA: GET answers 200; replace on resource/consumer/consumer_selector |
| resource | Auth0.ResourceServer | resource-servers | tested | W1 | P0; + scopes; replace on identifier; ownership: name prefix (no metadata); never is_system |
| resource | Auth0.Role | roles | tested | W1 | P0; + permissions; replace on type/owner_id (EA); ownership: name prefix |
| resource | Auth0.SelfServiceProfile | self-service-profiles | missing | W5a | P2; ownership: name prefix; plan-gated: run before the trial ends (~2027-01-02) |
| resource | Auth0.TokenExchangeProfile | token-exchange-profiles | missing | W5a | P2; replace on type/action_id; needs a custom-token-exchange Action; nuke before Action; plan-gated: run before the trial ends (~2027-01-02) |
| resource | Auth0.UserAttributeProfile | user-attribute-profiles | missing | W5b | P3; EA: GET answers 200 |
| resource | Auth0.VerifiableCredentialTemplate | verifiable-credentials | blocked: vendor approval — GET /verifiable-credentials/verification/templates → 403 feature_not_enabled 'This feature is not enabled for this tenant.' | — | P3 |
| resource | Auth0.WorkloadIdentityIssuer | workload-identity-issuers | blocked: vendor approval (Early Access) — GET /workload-identity-issuers → 403 insufficient_scope 'Insufficient scope, expected any of: read:workload_identity_issuers' | — | P1; unblocks the keyless binding path |
| event-source | Auth0.Action trigger binding (trigger-bound triggers: post-login, credentials-exchange, pre/post-user-registration, post-change-password, send-phone-message, password-reset-post-challenge, custom-phone-provider, custom-email-provider) | actions | tested | W2 | entity-bound triggers ride on TokenExchangeProfile (custom-token-exchange), EventStream (event-stream), Connection (password-hash-migration), mcp-tool |
| event-source | Auth0.EventStreamEventSource (webhook destination → a runtime's webhook; eventbridge → AWS; action → Auth0.Action) | event-streams | missing | W3 | plan-gated: run before the trial ends (~2027-01-02) |
| event-source | Auth0.EventSubscription (GET /events Server-Sent Events, cursor resume; long-running hosts only) | events | missing | W3 | needs SSE support in distilled (see distilled rows) |
| event-source | Auth0.LogStreamEventSource (http log stream → a runtime's webhook; eventbridge sink → AWS partner event source) | log-streams | missing | W3 | plan-gated: run before the trial ends (~2027-01-02) |
| binding | Auth0.GetActionExecution | actions | missing | W6c | bound to tenant; scope read:actions |
| binding | Auth0.GetBlockedIp | anomaly | missing | W6c | bound to tenant; scope read:anomaly_blocks |
| binding | Auth0.UnblockIp | anomaly | missing | W6c | bound to tenant; scope delete:anomaly_blocks |
| binding | Auth0.GetAccessToken (client-credentials token for a ResourceServer audience) | authentication-api | missing | W6c | needs the Authentication API in distilled (/oauth/token for any audience) |
| binding | Auth0.GetUserInfo (/userinfo for a user's access token) | authentication-api | missing | W6c | needs the Authentication API in distilled |
| binding | Auth0.VerifyAccessToken (verify an Auth0 JWT against the tenant JWKS for a ResourceServer audience) | authentication-api | missing | W6c | needs the Authentication API in distilled (JWKS, OIDC discovery) |
| binding | Auth0.RotateClientSecret | clients | missing | W6c | bound to Client; scope update:client_keys |
| binding | Auth0.DeleteConnectionUserByEmail | connections | missing | W6c | bound to Connection; scope delete:users |
| binding | Auth0.GetConnectionStatus | connections | missing | W6c | bound to Connection; scope read:connections |
| binding | Auth0.RotateConnectionKey | connections | missing | W6c | bound to Connection; scope create:connections_keys |
| binding | Auth0.SyncDirectoryProvisioning | connections | missing | W6c | bound to ConnectionDirectoryProvisioning; scope create:directory_provisionings |
| binding | Auth0.CreateDeviceCredential | device-credentials | missing | W6a | bound to tenant; scope create:current_user_device_credentials |
| binding | Auth0.DeleteDeviceCredential | device-credentials | missing | W6a | bound to tenant; scope delete:device_credentials |
| binding | Auth0.ListDeviceCredentials | device-credentials | missing | W6a | bound to tenant; scope read:device_credentials |
| binding | Auth0.GetEventDelivery | event-streams | missing | W3 | bound to EventStream; scope read:event_deliveries |
| binding | Auth0.ListEventDeliveries | event-streams | missing | W3 | bound to EventStream; scope read:event_streams |
| binding | Auth0.RedeliverEvent | event-streams | missing | W3 | bound to EventStream; scope update:event_deliveries |
| binding | Auth0.RedeliverEvents | event-streams | missing | W3 | bound to EventStream; scope update:event_deliveries |
| binding | Auth0.SendTestEvent | event-streams | missing | W3 | bound to EventStream; scope update:event_streams |
| binding | Auth0.AdvanceExperimentRamp | experimentation | blocked: vendor approval (Early Access) — Experiment Center (feature_not_entitled) | — | bound to Experiment; scope update:experimentation; EA |
| binding | Auth0.DeleteFlowExecution | flows | missing | W6c | bound to Flow; scope delete:flows_executions |
| binding | Auth0.GetFlowExecution | flows | missing | W6c | bound to Flow; scope read:flows_executions |
| binding | Auth0.ListFlowExecutions | flows | missing | W6c | bound to Flow; scope read:flows_executions |
| binding | Auth0.DeleteGrant | grants | missing | W6a | bound to tenant; scope delete:grants |
| binding | Auth0.DeleteUserGrants | grants | missing | W6a | bound to tenant; scope delete:grants |
| binding | Auth0.ListGrants | grants | missing | W6a | bound to tenant; scope read:grants |
| binding | Auth0.AssignGroupRoles | groups | missing | W6b | bound to Role; scope create:group_roles |
| binding | Auth0.DeleteGroup | groups | missing | W6b | bound to tenant; scope delete:groups |
| binding | Auth0.GetGroup | groups | missing | W6b | bound to tenant; scope read:groups |
| binding | Auth0.ListGroupMembers | groups | missing | W6b | bound to tenant; scope read:group_members |
| binding | Auth0.ListGroupRoles | groups | missing | W6b | bound to tenant; scope read:group_roles |
| binding | Auth0.ListGroups | groups | missing | W6b | bound to tenant; scope read:groups |
| binding | Auth0.RemoveGroupRoles | groups | missing | W6b | bound to Role; scope delete:group_roles |
| binding | Auth0.CreateGuardianEnrollmentTicket | guardian | missing | W6c | bound to tenant; scope create:guardian_enrollment_tickets |
| binding | Auth0.DeleteGuardianEnrollment | guardian | missing | W6c | bound to tenant; scope delete:guardian_enrollments |
| binding | Auth0.GetGuardianEnrollment | guardian | missing | W6c | bound to tenant; scope read:guardian_enrollments |
| binding | Auth0.ExportUsers | jobs | missing | W6a | bound to Connection; scope read:users |
| binding | Auth0.GetJob | jobs | missing | W6a | bound to tenant; scope create:users |
| binding | Auth0.GetJobErrors | jobs | missing | W6a | bound to tenant; scope create:users |
| binding | Auth0.ImportUsers | jobs | missing | W6a | bound to Connection; scope create:users |
| binding | Auth0.SendVerificationEmail | jobs | missing | W6a | bound to Client; scope update:users |
| binding | Auth0.GetSigningKey | keys | missing | W6c | bound to tenant; scope read:signing_keys |
| binding | Auth0.ListSigningKeys | keys | missing | W6c | bound to tenant; scope read:signing_keys |
| binding | Auth0.RekeyEncryptionKeys | keys | missing | W6c | bound to tenant; scope create:encryption_keys |
| binding | Auth0.RevokeSigningKey | keys | missing | W6c | bound to tenant; scope update:signing_keys |
| binding | Auth0.RotateSigningKey | keys | missing | W6c | bound to tenant; scope create:signing_keys |
| binding | Auth0.GetLog | logs | missing | W6c | bound to tenant; scope read:logs |
| binding | Auth0.ListLogs | logs | missing | W6c | bound to tenant; scope read:logs |
| binding | Auth0.AddOrganizationMembers | organizations | missing | W6b | bound to Organization; scope create:organization_members |
| binding | Auth0.AssignOrganizationGroupRoles | organizations | missing | W6b | bound to Organization; scope create:organization_group_roles |
| binding | Auth0.AssignOrganizationMemberRoles | organizations | missing | W6b | bound to Organization; scope create:organization_member_roles |
| binding | Auth0.CreateOrganizationInvitation | organizations | missing | W6b | bound to Organization; scope create:organization_invitations |
| binding | Auth0.DeleteOrganizationInvitation | organizations | missing | W6b | bound to Organization; scope delete:organization_invitations |
| binding | Auth0.GetOrganization | organizations | missing | W6b | bound to Organization; scope read:organizations; also a lifecycle read of Organization |
| binding | Auth0.GetOrganizationByName | organizations | missing | W6b | bound to tenant; scope read:organizations; also a lifecycle read of Organization |
| binding | Auth0.GetOrganizationInvitation | organizations | missing | W6b | bound to Organization; scope read:organization_invitations |
| binding | Auth0.ListOrganizationGroupRoles | organizations | missing | W6b | bound to Organization; scope read:organization_group_roles |
| binding | Auth0.ListOrganizationGroups | organizations | missing | W6b | bound to Organization; scope read:organization_groups |
| binding | Auth0.ListOrganizationInvitations | organizations | missing | W6b | bound to Organization; scope read:organization_invitations |
| binding | Auth0.ListOrganizationMemberEffectiveRoles | organizations | missing | W6b | bound to Organization; scope read:organization_member_effective_roles |
| binding | Auth0.ListOrganizationMemberRoles | organizations | missing | W6b | bound to Organization; scope read:organization_member_roles |
| binding | Auth0.ListOrganizationMemberRoleSourceGroups | organizations | missing | W6b | bound to Organization; scope read:organization_member_role_source_groups |
| binding | Auth0.ListOrganizationMembers | organizations | missing | W6b | bound to Organization; scope read:organization_members |
| binding | Auth0.ListOrganizationRoleGroups | organizations | missing | W6b | bound to Organization; scope read:roles; EA |
| binding | Auth0.ListOrganizationRoleMembers | organizations | missing | W6b | bound to Organization; scope read:roles; EA |
| binding | Auth0.ListOrganizations | organizations | missing | W6b | bound to tenant; scope read:organizations; also a lifecycle read of Organization |
| binding | Auth0.RemoveOrganizationGroupRoles | organizations | missing | W6b | bound to Organization; scope delete:organization_group_roles |
| binding | Auth0.RemoveOrganizationMemberRoles | organizations | missing | W6b | bound to Organization; scope delete:organization_member_roles |
| binding | Auth0.RemoveOrganizationMembers | organizations | missing | W6b | bound to Organization; scope delete:organization_members |
| binding | Auth0.DeleteRefreshToken | refresh-tokens | missing | W6a | bound to tenant; scope delete:refresh_tokens |
| binding | Auth0.GetRefreshToken | refresh-tokens | missing | W6a | bound to tenant; scope read:refresh_tokens |
| binding | Auth0.ListRefreshTokens | refresh-tokens | missing | W6a | bound to tenant; scope read:refresh_tokens; EA |
| binding | Auth0.RevokeRefreshTokens | refresh-tokens | missing | W6a | bound to tenant; scope delete:refresh_tokens; EA |
| binding | Auth0.UpdateRefreshToken | refresh-tokens | missing | W6a | bound to tenant; scope update:refresh_tokens |
| binding | Auth0.AssignRoleGroups | roles | missing | W6b | bound to Role; scope create:group_roles |
| binding | Auth0.AssignRoleUsers | roles | missing | W6b | bound to Role; scope update:roles |
| binding | Auth0.GetRole | roles | missing | W6b | bound to Role; scope read:roles; also a lifecycle read of Role |
| binding | Auth0.ListRoleGroups | roles | missing | W6b | bound to Role; scope read:group_roles |
| binding | Auth0.ListRoles | roles | missing | W6b | bound to tenant; scope read:roles; also a lifecycle read of Role |
| binding | Auth0.ListRoleUsers | roles | missing | W6b | bound to Role; scope read:users |
| binding | Auth0.RemoveRoleGroups | roles | missing | W6b | bound to Role; scope delete:group_roles |
| binding | Auth0.CreateSsoTicket | self-service-profiles | missing | W6b | bound to SelfServiceProfile; scope create:sso_access_tickets |
| binding | Auth0.RevokeSsoTicket | self-service-profiles | missing | W6b | bound to SelfServiceProfile; scope delete:sso_access_tickets |
| binding | Auth0.DeleteSession | sessions | missing | W6a | bound to tenant; scope delete:sessions |
| binding | Auth0.GetSession | sessions | missing | W6a | bound to tenant; scope read:sessions |
| binding | Auth0.RevokeSession | sessions | missing | W6a | bound to tenant; scope delete:sessions |
| binding | Auth0.UpdateSession | sessions | missing | W6a | bound to tenant; scope update:sessions |
| binding | Auth0.GetActiveUserCount | stats | missing | W6c | bound to tenant; scope read:stats |
| binding | Auth0.GetDailyStats | stats | missing | W6c | bound to tenant; scope read:stats |
| binding | Auth0.CreateEmailVerificationTicket | tickets | missing | W6a | bound to tenant; scope create:user_tickets |
| binding | Auth0.CreatePasswordChangeTicket | tickets | missing | W6a | bound to tenant; scope create:user_tickets |
| binding | Auth0.GetUserBlocks | user-blocks | missing | W6a | bound to tenant; scope read:users |
| binding | Auth0.GetUserBlocksByIdentifier | user-blocks | missing | W6a | bound to tenant; scope read:users |
| binding | Auth0.UnblockUser | user-blocks | missing | W6a | bound to tenant; scope update:users |
| binding | Auth0.UnblockUserByIdentifier | user-blocks | missing | W6a | bound to tenant; scope update:users |
| binding | Auth0.AssignUserPermissions | users | missing | W6a | bound to ResourceServer; scope update:users |
| binding | Auth0.AssignUserRoles | users | missing | W6a | bound to Role; scope update:users |
| binding | Auth0.ClearUserRiskAssessors | users | missing | W6a | bound to tenant; scope update:users |
| binding | Auth0.CreateUser | users | missing | W6a | bound to Connection; scope create:users |
| binding | Auth0.CreateUserAuthenticationMethod | users | missing | W6a | bound to tenant; scope create:authentication_methods |
| binding | Auth0.DeleteUser | users | missing | W6a | bound to tenant; scope delete:users |
| binding | Auth0.DeleteUserAuthenticationMethod | users | missing | W6a | bound to tenant; scope delete:authentication_methods |
| binding | Auth0.DeleteUserAuthenticationMethods | users | missing | W6a | bound to tenant; scope delete:authentication_methods |
| binding | Auth0.DeleteUserAuthenticators | users | missing | W6a | bound to tenant; scope delete:guardian_enrollments |
| binding | Auth0.DeleteUserConsentSigningKey | users | missing | W6a | bound to tenant; scope update:users; EA |
| binding | Auth0.DeleteUserMultifactorProvider | users | missing | W6a | bound to tenant; scope update:users |
| binding | Auth0.DeleteUserRefreshTokens | users | missing | W6a | bound to tenant; scope delete:refresh_tokens |
| binding | Auth0.DeleteUserSessions | users | missing | W6a | bound to tenant; scope delete:sessions |
| binding | Auth0.GetUser | users | missing | W6a | bound to tenant; scope read:users |
| binding | Auth0.GetUserAuthenticationMethod | users | missing | W6a | bound to tenant; scope read:authentication_methods |
| binding | Auth0.GetUserConsentSigningKey | users | missing | W6a | bound to tenant; scope read:users; EA |
| binding | Auth0.InvalidateUserRememberBrowser | users | missing | W6a | bound to tenant; scope update:users |
| binding | Auth0.LinkUserIdentity | users | missing | W6a | bound to tenant; scope update:users |
| binding | Auth0.ListUserAuthenticationMethods | users | missing | W6a | bound to tenant; scope read:authentication_methods |
| binding | Auth0.ListUserConnectedAccounts | users | missing | W6a | bound to tenant; scope read:users |
| binding | Auth0.ListUserConsentSigningKeys | users | missing | W6a | bound to tenant; scope read:users; EA |
| binding | Auth0.ListUserEffectivePermissions | users | missing | W6a | bound to tenant; scope read:user_effective_permissions |
| binding | Auth0.ListUserEffectiveRoles | users | missing | W6a | bound to tenant; scope read:user_effective_roles |
| binding | Auth0.ListUserEnrollments | users | missing | W6a | bound to tenant; scope read:users |
| binding | Auth0.ListUserGroups | users | missing | W6a | bound to tenant; scope read:groups |
| binding | Auth0.ListUserLogs | users | missing | W6a | bound to tenant; scope read:logs |
| binding | Auth0.ListUserOrganizations | users | missing | W6a | bound to tenant; scope read:organizations |
| binding | Auth0.ListUserPermissionRoleSources | users | missing | W6a | bound to tenant; scope read:user_permission_source_roles |
| binding | Auth0.ListUserPermissions | users | missing | W6a | bound to tenant; scope read:users |
| binding | Auth0.ListUserRefreshTokens | users | missing | W6a | bound to tenant; scope read:refresh_tokens |
| binding | Auth0.ListUserRoles | users | missing | W6a | bound to tenant; scope read:users |
| binding | Auth0.ListUserRoleSourceGroups | users | missing | W6a | bound to tenant; scope read:user_role_source_groups |
| binding | Auth0.ListUsers | users | missing | W6a | bound to tenant; scope read:users |
| binding | Auth0.ListUserSessions | users | missing | W6a | bound to tenant; scope read:sessions |
| binding | Auth0.RegenerateUserRecoveryCode | users | missing | W6a | bound to tenant; scope update:users |
| binding | Auth0.RemoveUserPermissions | users | missing | W6a | bound to ResourceServer; scope update:users |
| binding | Auth0.RemoveUserRoles | users | missing | W6a | bound to Role; scope update:users |
| binding | Auth0.ReplaceUserAuthenticationMethods | users | missing | W6a | bound to tenant; scope update:authentication_methods |
| binding | Auth0.RevokeUserAccess | users | missing | W6a | bound to tenant; scope delete:sessions |
| binding | Auth0.UnlinkUserIdentity | users | missing | W6a | bound to tenant; scope update:users |
| binding | Auth0.UpdateUser | users | missing | W6a | bound to tenant; scope update:users |
| binding | Auth0.UpdateUserAuthenticationMethod | users | missing | W6a | bound to tenant; scope update:authentication_methods |
| binding | Auth0.GetUsersByEmail | users-by-email | missing | W6a | bound to tenant; scope read:users |
| bindings-module | Auth0Bindings — Bind + withCredentials, key path (per-host M2M Client + Management API ClientGrant, secret Redacted in host env) | — | missing | W2 | Auth0 scopes are tenant-wide per object type: least privilege stops at the operation |
| bindings-module | Auth0Bindings — federated path (Client with client_authentication_methods.workload_federation trusting the host's OIDC issuer) | workload-identity-issuers | blocked: vendor approval (Early Access) — needs WorkloadIdentityIssuer | — |  |
| workflow-engine | Auth0 workflow engine | flows | out-of-scope: Auth0 has no code-first durable engine — Forms and Flows are no-code JSON node graphs with no durable sleep, no external-event wait a run can be signalled through, and no API to start a run; Actions are request-scoped | — |  |
| example | examples/auth0-action (effectful Action on credentials-exchange with a binding) | actions | missing | W7 |  |
| example | examples/auth0-action-async (async Action with InferEnv) | actions | missing | W7 |  |
| example | examples/auth0-service-to-service (one runtime calls another with an M2M token) | client-grants | missing | W7 | needs Auth0.GetAccessToken |
| example | examples/auth0-event-stream (webhook event stream into a Worker) | event-streams | missing | W7 |  |
| example | examples/auth0-log-stream (http log stream into a Worker) | log-streams | missing | W7 |  |
| example | examples/auth0-organizations (B2B: organizations, connections, invitations from a runtime) | organizations | missing | W7 |  |
| example | examples/auth0-protected-api (Cloudflare Worker verifies Auth0 JWTs for a ResourceServer) | resource-servers | missing | W7 | needs Auth0.VerifyAccessToken |
| docs | auth0/access-control/organizations.mdx | — | missing | W8 |  |
| docs | auth0/access-control/roles-and-permissions.mdx | — | missing | W8 |  |
| docs | auth0/access/bindings-and-scopes.mdx (Accounts & access) | — | missing | W8 |  |
| docs | auth0/access/tenants-and-tokens.mdx (Accounts & access) | — | missing | W8 |  |
| docs | auth0/applications/applications-and-apis.mdx (Client, ResourceServer, ClientGrant) | — | missing | W8 |  |
| docs | auth0/compute/actions.mdx (both forms, triggers) | — | missing | W8 |  |
| docs | auth0/events/event-streams.mdx | — | missing | W8 |  |
| docs | auth0/events/log-streams.mdx | — | missing | W8 |  |
| docs | auth0/login/connections.mdx | — | missing | W8 |  |
| docs | auth0/login/universal-login.mdx (Branding, Prompt, templates, custom domains) | — | missing | W8 |  |
| docs | auth0/security/attack-protection.mdx | — | missing | W8 |  |
| docs | auth0/security/mfa.mdx | — | missing | W8 |  |
| docs | auth0/setup.mdx | — | implemented | W8 | written with the scaffold; re-check against docs.md |
| docs | auth0/tenant/tenant-settings.mdx | — | missing | W8 |  |
| docs | auth0/tutorial/part-1.mdx — Your first Stack (a ResourceServer + Client) | — | missing | W8 |  |
| docs | auth0/tutorial/part-2.mdx — Add an Action | — | missing | W8 |  |
| docs | auth0/tutorial/part-3.mdx — Testing | — | missing | W8 |  |
| docs | auth0/tutorial/part-4.mdx — Stages | — | missing | W8 |  |
| docs | auth0/tutorial/part-5.mdx — CI/CD | — | missing | W8 |  |
| docs | auth0/what-is-auth0.mdx | — | missing | W8 |  |
| docs | Generated reference website/src/content/docs/providers/Auth0/ (pnpm docs:gen; scripts/generate-api-reference.ts registration) | — | missing | W8 |  |
| docs | packages/auth0/README.md type-checked example | — | missing | W8 |  |
| docs | website/src/content/docs/auth0/index.mdx — Overview to the hub standard (quick example, HubMap) | — | missing | W8 | Out of scope section written in the catalog wave |
| distilled | Authentication API module (manual spec: /.well-known/jwks.json, /.well-known/openid-configuration, /oauth/token, /userinfo) | — | missing | W6c |  |
| distilled | Pagination traits on list operations (none of the 495 is a PaginatedOperationMethod) | — | missing | W1 | list must page exhaustively |
| distilled | postUsersImports: multipart/form-data upload and the Job response schema (generated as {}) | — | missing | W6a |  |
| distilled | subscribeEvents: text/event-stream response as a Stream | — | missing | W3 |  |
| distilled | Typed errors: resource-specific not-found and entitlement tags (catalog README, 'Not-found semantics') | — | missing | W1+ | patched as each wave's tests hit them; Auth0 is one distilled service: one patch owner at a time |
| out-of-scope | Auth0.Group (resource) | groups | out-of-scope: end-user data synced from directories (no create API); bindings | — |  |
| out-of-scope | Legacy Guardian SMS/phone provider and template settings | guardian | out-of-scope: deprecated (403 legacy_mfa_phone_provider_not_allowed); PhoneProvider/PhoneTemplate replace them | — |  |
| out-of-scope | Auth0.Hook | hooks | out-of-scope: deprecated (API read-only: 403 hooks_not_allowed) | — |  |
| out-of-scope | Auth0.Job / Ticket (resources) | jobs | out-of-scope: one-shot end-user operations; bindings | — |  |
| out-of-scope | Auth0.Log / Stats (resources) | logs | out-of-scope: end-user data (tenant logs and counters); bindings | — |  |
| out-of-scope | Auth0.OrganizationMember / OrganizationInvitation / GuardianEnrollment (resources) | organizations | out-of-scope: end-user data; bindings | — |  |
| out-of-scope | Auth0.Rule / RulesConfig | rules | out-of-scope: deprecated (Rules end of life; Actions replace them) | — |  |
| out-of-scope | Auth0.Session / RefreshToken / Grant / DeviceCredential (resources) | sessions | out-of-scope: end-user data; bindings | — |  |
| out-of-scope | Auth0.UserBlock / BlockedIp (resources) | user-blocks | out-of-scope: end-user data; bindings | — |  |
| out-of-scope | Auth0.User (resource) | users | out-of-scope: end-user data; managed through the users bindings | — |  |
<!-- rows:end -->
