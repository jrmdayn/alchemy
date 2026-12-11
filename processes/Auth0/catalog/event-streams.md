# Auth0 catalog: Event streams

Management API tag `event-streams`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

An event stream pushes tenant change events (`user.created`, `organization.member.added`, `role.updated`, …, 33 types) as CloudEvents to a destination: a **webhook**, **AWS EventBridge** (partner event source), or an **Auth0 Action** (`event-stream` trigger). This is an event source for runtimes.

## Resources

### Auth0.EventStream

Kind: resource · Wave: W3 · Priority: P1 · Status: missing

- **Props:** `name?` (physical name), `subscriptions` (event types), `destination` (`{ type: "webhook", configuration: { webhook_endpoint, webhook_authorization } }` | `{ type: "eventbridge", configuration: { aws_account_id, aws_region } }` | `{ type: "action", configuration: { action_id } }`), `status?` (`enabled` | `disabled`)
- **Replacement:** `destination.type` when it is or becomes `eventbridge` (the PATCH union accepts only webhook and action destinations)
- **Attributes:** `eventStreamId`, `name`, `status`, `destination` (authorization secrets `Redacted`), `subscriptions`, `awsPartnerEventSource` (eventbridge)
- **Lifecycle:** `createEventStream` (create) · `deleteEventStream` (delete) · `getEventStream` (read) · `getEventStreams` (list) · `updateEventStream` (update)
- **Ownership:** name prefix
- **`list`:** `getEventStreams` (checkpoint paging) filtered by name shape
- **nuke:** `dependsOn: ["Auth0.Action"]` (an action destination goes first)
- **Not found:** 404 "The requested stream does not exist." (probe, real-format id `est_` + 22; malformed → 400 `invalid_uri`); patch `EventStreamNotFound`
- **Testability:** yes — webhook destination to a fixture Worker; plan-gated, run during the trial

## Bindings

Delivery inspection and redelivery from a runtime; `SendTestEvent` emits a test event through the stream and is what the event-source tests use to fire it.
| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.GetEventDelivery` | `getDeliveriesByEventId` | EventStream | read:event_deliveries | missing |
| `Auth0.ListEventDeliveries` | `getEventDeliveries` | EventStream | read:event_streams, read:event_deliveries | missing |
| `Auth0.RedeliverEvents` | `postRedeliver` | EventStream | update:event_deliveries | missing |
| `Auth0.RedeliverEvent` | `postRedeliverByEventId` | EventStream | update:event_deliveries | missing |
| `Auth0.SendTestEvent` | `postTestEvent` | EventStream | update:event_streams | missing |

## Event sources

- **`Auth0.EventStreamEventSource`**: contract `(stream: EventStream) => handler`, implemented per runtime: a webhook destination pointing at the runtime's URL (core `WebhookHost`), with a generated `webhook_authorization` secret the handler checks; eventbridge → an AWS EventBridge rule on the partner bus feeding a Lambda; action → `Auth0.Action` on the `event-stream` trigger.

## Testability

yes (webhook); eventbridge needs an AWS account (cross-provider test).

## Priority

P1, wave W3 (before the trial ends).

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createEventStream` |  | `POST /event-streams` | create:event_streams | resource-lifecycle | EventStream | create |
| `deleteEventStream` |  | `DELETE /event-streams/{id}` | delete:event_streams | resource-lifecycle | EventStream | delete |
| `getDeliveriesByEventId` |  | `GET /event-streams/{id}/deliveries/{event_id}` | read:event_deliveries | binding | GetEventDelivery |  |
| `getEventDeliveries` |  | `GET /event-streams/{id}/deliveries` | read:event_streams, read:event_deliveries | binding | ListEventDeliveries |  |
| `getEventStream` |  | `GET /event-streams/{id}` | read:event_streams | resource-lifecycle | EventStream | read |
| `getEventStreams` |  | `GET /event-streams` | read:event_streams | resource-lifecycle | EventStream | list |
| `postRedeliver` |  | `POST /event-streams/{id}/redeliver` | update:event_deliveries | binding | RedeliverEvents |  |
| `postRedeliverByEventId` |  | `POST /event-streams/{id}/redeliver/{event_id}` | update:event_deliveries | binding | RedeliverEvent |  |
| `postTestEvent` |  | `POST /event-streams/{id}/test` | update:event_streams | binding | SendTestEvent |  |
| `updateEventStream` |  | `PATCH /event-streams/{id}` | update:event_streams | resource-lifecycle | EventStream | update |
<!-- operations:end -->
