# Auth0 catalog: Log streams

Management API tag `log-streams`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

A log stream exports tenant logs (logins, failures, API calls) to a sink: HTTP webhook, AWS EventBridge, Azure Event Grid, Datadog, Splunk, Sumo Logic, Segment, Mixpanel. The HTTP and EventBridge sinks make it an event source for runtimes.

## Resources

### Auth0.LogStream

Kind: resource · Wave: W3 · Priority: P1 · Status: missing

- **Props:** `name?` (physical name), `type` (`http` | `eventbridge` | `eventgrid` | `datadog` | `splunk` | `sumo` | `segment` | `mixpanel`), `sink` (per type; tokens/keys write-only `Redacted`), `filters?`, `isPriority?`, `piiConfig?`, `status?` (`active` | `paused`), `startFrom?` (create-only checkpoint)
- **Replacement:** `type`, `startFrom`
- **Attributes:** `logStreamId`, `name`, `type`, `status`, `sink` (secrets redacted; eventbridge: `awsPartnerEventSource`)
- **Lifecycle:** `createLogStream` (create) · `deleteLogStream` (delete) · `getLogStream` (read) · `getLogStreams` (list) · `updateLogStream` (update)
- **Reconcile:** observe by id; ensure `createLogStream`; sync `updateLogStream` (secrets always sent since they are not read back); a stream Auth0 suspended after failures is set back to `active` when desired
- **Delete:** `deleteLogStream`
- **Ownership:** name prefix
- **`list`:** `getLogStreams` by name shape
- **nuke:** none
- **Not found:** unknown: a malformed id answers **500** InternalServerError and an `lst_` + 22 id answers 400 `invalid_uri` (probe); probe a real deleted id in the wave and patch `LogStreamNotFound`
- **Testability:** yes — http sink to a fixture Worker; plan-gated (log streaming is a paid feature), run during the trial

## Bindings

None.

## Event sources

- **`Auth0.LogStreamEventSource`**: contract `(stream) => handler for log batches`, implemented per runtime: an `http` log stream pointing at the runtime's URL (core `WebhookHost`), JSON lines or array, with an `httpAuthorization` secret the handler checks; on AWS, an `eventbridge` sink + an EventBridge rule on the partner event bus feeding a Lambda.

## Testability

yes (http); eventbridge needs an AWS account (cross-provider).

## Priority

P1, wave W3 (before the trial ends).

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createLogStream` |  | `POST /log-streams` | create:log_streams | resource-lifecycle | LogStream | create |
| `deleteLogStream` |  | `DELETE /log-streams/{id}` | delete:log_streams | resource-lifecycle | LogStream | delete |
| `getLogStream` |  | `GET /log-streams/{id}` | read:log_streams | resource-lifecycle | LogStream | read |
| `getLogStreams` |  | `GET /log-streams` | read:log_streams | resource-lifecycle | LogStream | list |
| `updateLogStream` |  | `PATCH /log-streams/{id}` | update:log_streams | resource-lifecycle | LogStream | update |
<!-- operations:end -->
