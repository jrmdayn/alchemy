import { Retry as Auth0Retry } from "@distilled.cloud/auth0/Retry";
import { CredentialsStoreLive } from "alchemy/Auth/Credentials";
import { ProfileStoreLive } from "alchemy/Auth/Profile";
import * as Provider from "alchemy/Provider";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as Layer from "effect/Layer";
import { Action, ActionProvider } from "./Action.ts";
import { Auth0Auth } from "./AuthProvider.ts";
import { Client, ClientProvider } from "./Client.ts";
import { ClientGrant, ClientGrantProvider } from "./ClientGrant.ts";
import { Connection, ConnectionProvider } from "./Connection.ts";
import * as Credentials from "./Credentials.ts";
import * as Retry from "./internal/Retry.ts";
import { Organization, OrganizationProvider } from "./Organization.ts";
import { ResourceServer, ResourceServerProvider } from "./ResourceServer.ts";
import { Role, RoleProvider } from "./Role.ts";

export { Credentials } from "@distilled.cloud/auth0/Credentials";

export class Providers extends Provider.ProviderCollection<Providers>()("Auth0") {}

export type ProviderRequirements = Layer.Services<ReturnType<typeof providers>>;

/**
 * Auth0 providers and credentials. Registers the Auth0 AuthProvider so
 * `alchemy profile edit` can configure it, and wires the Management API
 * credentials, retry policy and HTTP client the resource providers use.
 */
export const providers = () =>
  Layer.effect(
    Providers,
    Provider.collection([
      Action,
      Client,
      ClientGrant,
      Connection,
      Organization,
      ResourceServer,
      Role,
    ]),
  ).pipe(
    Layer.provide(
      Layer.mergeAll(
        ActionProvider(),
        ClientProvider(),
        ClientGrantProvider(),
        ConnectionProvider(),
        OrganizationProvider(),
        ResourceServerProvider(),
        RoleProvider(),
      ),
    ),
    Layer.provideMerge(Layer.succeed(Auth0Retry, Retry.policy)),
    Layer.provideMerge(Credentials.providedOrDefault()),
    Layer.provideMerge(FetchHttpClient.layer),
    Layer.provideMerge(Auth0Auth),
    Layer.provideMerge(ProfileStoreLive),
    Layer.provideMerge(CredentialsStoreLive),
    Layer.orDie,
  );
