# Auth0 catalog: Prompts (Universal Login)

Management API tag `prompts`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

Universal Login settings: identifier-first and WebAuthn-first flags, custom text per prompt and language, partials (HTML slots inserted into prompt screens), and per-screen rendering (Advanced Customization for Universal Login, ACUL).

## Resources

### Auth0.Prompt

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

Tenant-wide Universal Login flags.

- **Props:** `universalLoginExperience?` (`new` | `classic`), `identifierFirst?`, `webauthnPlatformFirstFactor?`
- **Replacement:** none (every prop updates in place)
- **Attributes:** same
- **Lifecycle:** `getPrompts` (read/capture) · `updatePrompts` (update/restore)
- **Delete:** restore the value captured on first reconcile (the pre-stack value), never a guessed default
- **Ownership:** tenant singleton
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes; label `auth0:tenant`

### Auth0.PromptCustomText

Kind: singleton · Wave: W4 · Priority: P1 · Status: missing

Custom text for one prompt in one language (for example the `login` prompt in `en`).

- **Props:** `prompt`, `language`, `text` (screen → key → string)
- **Replacement:** `prompt`, `language`
- **Attributes:** same
- **Lifecycle:** `getCustomTextByLanguage` (read/capture) · `putCustomTextByLanguage` (update/restore)
- **Reconcile:** `getCustomTextByLanguage` (captured on first reconcile) → `putCustomTextByLanguage`
- **Delete:** `putCustomTextByLanguage` with the captured text (`{}` when none was set)
- **Ownership:** keyed singleton per (prompt, language)
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** yes; label `auth0:tenant`

### Auth0.PromptPartial

Kind: singleton · Wave: W5a · Priority: P3 · Status: missing

HTML partials for one prompt (`form-content-start`, `form-content-end`, `secondary-actions-start`, …).

- **Props:** `prompt`, `partials` (screen → slot → HTML)
- **Replacement:** `prompt`
- **Attributes:** same
- **Lifecycle:** `getPartials` (read/capture) · `putPartials` (update/restore)
- **Reconcile:** `getPartials` (capture) → `putPartials`
- **Delete:** `putPartials` with the captured partials
- **Ownership:** keyed singleton per prompt
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** limited — needs a page template, which needs a ready custom domain (see branding `UniversalLoginTemplate`; probe: 403 `operation_not_supported`); gate with the custom domain tests; distilled generates the body and response of `putPartials` as empty: patch the schema first

### Auth0.PromptRendering

Kind: singleton · Wave: W5a · Priority: P3 · Status: missing

Rendering settings for one screen of one prompt: `standard` or `advanced` (ACUL) mode, head tags, context configuration, filters.

- **Props:** `prompt`, `screen`, `renderingMode`, `contextConfiguration?`, `defaultHeadTagsDisabled?`, `usePageTemplate?`, `headTags?`, `filters?`
- **Replacement:** `prompt`, `screen`
- **Attributes:** same
- **Lifecycle:** `getAllRendering` (list) · `getRendering` (read/capture) · `patchRendering` (update/restore)
- **Reconcile:** `getRendering` (capture) → `patchRendering`
- **Delete:** `patchRendering` with the captured settings
- **Ownership:** keyed singleton per (prompt, screen)
- **`list`:** returns `[]`
- **nuke:** `nuke: { singleton: true }`
- **Not found:** n/a (always present)
- **Testability:** limited — `advanced` mode requires a custom domain (402/403 otherwise); `GET` answers 200 on the trial (probe); run in W5a with the custom domain

## Bindings

None.

## Event sources

None.

## Testability

Prompt and custom text: yes. Partials and ACUL rendering: need a custom domain.

## Priority

P1 (Prompt, PromptCustomText, wave W4), P3 (PromptPartial, PromptRendering, wave W5a).

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `getAllRendering` |  | `GET /prompts/rendering` | read:prompts | resource-lifecycle | PromptRendering | list |
| `getCustomTextByLanguage` |  | `GET /prompts/{prompt}/custom-text/{language}` | read:prompts | resource-lifecycle | PromptCustomText | read/capture |
| `getPartials` |  | `GET /prompts/{prompt}/partials` | read:prompts | resource-lifecycle | PromptPartial | read/capture |
| `getPrompts` |  | `GET /prompts` | read:prompts | resource-lifecycle | Prompt | read/capture |
| `getRendering` |  | `GET /prompts/{prompt}/screen/{screen}/rendering` | read:prompts | resource-lifecycle | PromptRendering | read/capture |
| `patchBulkRendering` |  | `PATCH /prompts/rendering` | update:prompts | internal |  | bulk variant of patchRendering; each PromptRendering patches its own screen |
| `patchRendering` |  | `PATCH /prompts/{prompt}/screen/{screen}/rendering` | update:prompts | resource-lifecycle | PromptRendering | update/restore |
| `putCustomTextByLanguage` |  | `PUT /prompts/{prompt}/custom-text/{language}` | update:prompts | resource-lifecycle | PromptCustomText | update/restore |
| `putPartials` |  | `PUT /prompts/{prompt}/partials` | update:prompts | resource-lifecycle | PromptPartial | update/restore |
| `updatePrompts` |  | `PATCH /prompts` | update:prompts | resource-lifecycle | Prompt | update/restore |
<!-- operations:end -->
