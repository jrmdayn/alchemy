# Auth0 catalog: Forms

Management API tag `forms`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Forms are custom Universal Login steps (progressive profiling, consent, custom sign-up fields) built from nodes; a Form can run Flows.

## Resources

### Auth0.Form

Kind: resource · Wave: W5b · Priority: P2 · Status: missing

- **Props:** `name?` (physical name), `nodes`, `start`, `ending`, `messages`, `languages`, `translations`, `style`
- **Replacement:** none (every prop updates in place)
- **Attributes:** `formId`, `name`
- **Lifecycle:** `createForm` (create) · `deleteForm` (delete) · `getForm` (read) · `getForms` (list) · `updateForm` (update)
- **Ownership:** name prefix
- **`list`:** `getForms` by name shape
- **nuke:** `dependsOn: ["Auth0.Flow"]`
- **Not found:** 404 "Form not found" (probe, real-format id `ap_` + 22); patch `FormNotFound`
- **Testability:** yes

## Bindings

None.

## Event sources

None.

## Testability

yes.

## Priority

P2, wave W5b.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createForm` |  | `POST /forms` | create:forms | resource-lifecycle | Form | create |
| `deleteForm` |  | `DELETE /forms/{id}` | delete:forms | resource-lifecycle | Form | delete |
| `getForm` |  | `GET /forms/{id}` | read:forms | resource-lifecycle | Form | read |
| `getForms` |  | `GET /forms` | read:forms | resource-lifecycle | Form | list |
| `updateForm` |  | `PATCH /forms/{id}` | update:forms | resource-lifecycle | Form | update |
<!-- operations:end -->
