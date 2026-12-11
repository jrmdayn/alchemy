# Auth0 catalog: Events (Server-Sent Events subscription)

Management API tag `events`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

`GET /events` streams the same tenant change events as event streams over Server-Sent Events, with a resumable cursor (`from`) and event-type filters. A long-lived connection: suits containers and servers, not Workers or Lambdas.

## Resources

None. Every operation here is a binding or internal.

## Bindings

None.

## Event sources

- **`Auth0.EventSubscription`**: an event source for long-running hosts (`subscribeEvents` with `from` cursor persistence, reconnect on 410 by resuming from `from_timestamp`). Needs distilled to expose the `text/event-stream` body as a `Stream` (today the generated operation decodes one response). The scope `read:events` is the only grant. Max concurrent connections are limited (403 "Maximum concurrent event stream connections reached").

## Testability

limited — needs SSE support in distilled; a container/Node host fixture.

## Priority

P2, wave W3.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `subscribeEvents` |  | `GET /events` | read:events | event-source | EventSubscription |  |
<!-- operations:end -->
