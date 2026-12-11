# @alchemy.run/auth0

[Auth0](https://auth0.com) for [Alchemy](https://alchemy.run). Manage an Auth0 tenant from your stack through the Management API.

```sh
npm install alchemy @alchemy.run/auth0 effect
```

Resources are in progress. Today the package connects a stack to a tenant: it stores a Machine to Machine application's credentials in an Alchemy profile and exchanges them for Management API tokens.

```typescript
// alchemy.run.ts
import * as Alchemy from "alchemy";
import * as Auth0 from "@alchemy.run/auth0";
import * as Effect from "effect/Effect";

export default Alchemy.Stack(
  "Identity",
  {
    providers: Auth0.providers(),
    state: Alchemy.localState(),
  },
  Effect.gen(function* () {
    return {};
  }),
);
```

Store the tenant domain, client ID and client secret in a profile:

```sh
alchemy profile edit --add Auth0
```

In CI, set `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID` and `AUTH0_CLIENT_SECRET`.

## Learn more

- [Auth0 on alchemy.run](https://alchemy.run/auth0)
- [Setup](https://alchemy.run/auth0/setup)
