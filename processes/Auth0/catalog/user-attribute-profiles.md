# Auth0 catalog: User attribute profiles (Early Access)

Management API tag `user-attribute-profiles`. Distilled: `@distilled.cloud/auth0/unstable/auth0` (Early Access). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A user attribute profile maps attributes from enterprise identity providers (OIDC, SAML, SCIM) to Auth0 user fields; self-service profiles and connections reference one. Templates are a read-only catalog users copy from.

## Resources

### Auth0.UserAttributeProfile

Kind: resource · Wave: W5b · Priority: P3 · Status: missing

- **Props:** `name`, `userId?` (mapping of the user id per strategy), `userAttributes`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `profileId`, props
- **Lifecycle:** `createUserAttributeProfile` (create) · `deleteUserAttributeProfile` (delete) · `getUserAttributeProfile` (read) · `getUserAttributeProfiles` (list) · `updateUserAttributeProfile` (update)
- **Ownership:** name prefix
- **`list`:** `getUserAttributeProfiles` by name shape
- **nuke:** none of its own (SelfServiceProfile declares `dependsOn: ["Auth0.UserAttributeProfile"]`)
- **Not found:** 404 "User attribute profile not found." (probe); patch `UserAttributeProfileNotFound`
- **Testability:** limited — EA: `GET` answers 200 (probe); probe the create in the wave, else blocked (vendor approval)

## Bindings

None.

## Event sources

None.

## Testability

limited (EA).

## Priority

P3, wave W5b.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createUserAttributeProfile` | EA | `POST /user-attribute-profiles` | create:user_attribute_profiles | resource-lifecycle | UserAttributeProfile | create |
| `deleteUserAttributeProfile` | EA | `DELETE /user-attribute-profiles/{id}` | delete:user_attribute_profiles | resource-lifecycle | UserAttributeProfile | delete |
| `getUserAttributeProfile` | EA | `GET /user-attribute-profiles/{id}` | read:user_attribute_profiles | resource-lifecycle | UserAttributeProfile | read |
| `getUserAttributeProfiles` | EA | `GET /user-attribute-profiles` | read:user_attribute_profiles | resource-lifecycle | UserAttributeProfile | list |
| `getUserAttributeProfileTemplate` | EA | `GET /user-attribute-profiles/templates/{id}` | read:user_attribute_profiles | internal |  | read-only catalog of templates; users copy a template's values into UserAttributeProfile props |
| `getUserAttributeProfileTemplates` | EA | `GET /user-attribute-profiles/templates` | read:user_attribute_profiles | internal |  | read-only catalog of templates |
| `updateUserAttributeProfile` | EA | `PATCH /user-attribute-profiles/{id}` | update:user_attribute_profiles | resource-lifecycle | UserAttributeProfile | update |
<!-- operations:end -->
