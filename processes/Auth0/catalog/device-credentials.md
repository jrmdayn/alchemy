# Auth0 catalog: Device credentials

Management API tag `device-credentials`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

End-user data: these operations act on users and their sessions, tokens and devices, which apps create at runtime. They are bindings; there is no resource (out of scope as a resource, see README). Device credentials are refresh-token-rotation public keys registered per user and device.

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.CreateDeviceCredential` | `createDeviceCredentials` | tenant | create:current_user_device_credentials | missing |
| `Auth0.DeleteDeviceCredential` | `deleteDeviceCredentials` | tenant | delete:device_credentials, delete:current_user_device_credentials | missing |
| `Auth0.ListDeviceCredentials` | `getDeviceCredentials` | tenant | read:device_credentials | missing |

## Event sources

None.

## Testability

yes (bindings).

## Priority

P3, wave W6a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `createDeviceCredentials` |  | `POST /device-credentials` | create:current_user_device_credentials | binding | CreateDeviceCredential |  |
| `deleteDeviceCredentials` |  | `DELETE /device-credentials/{id}` | delete:device_credentials, delete:current_user_device_credentials | binding | DeleteDeviceCredential |  |
| `getDeviceCredentials` |  | `GET /device-credentials` | read:device_credentials | binding | ListDeviceCredentials |  |
<!-- operations:end -->
