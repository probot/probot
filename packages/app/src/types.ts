import type { IncomingMessage, ServerResponse } from "node:http";
import type { RequestRequestOptions } from "@octokit/types";
import type {
  EmitterWebhookEvent as WebhookEvent,
  Webhooks,
} from "@octokit/webhooks";
import type { Logger } from "pino";
import type { GetLogOptions } from "./helpers/get-log.js";
import type { LogFormat } from "./helpers/validate-log-format.js";
import type { LogLevel } from "./helpers/validate-log-level.js";

import type { Context } from "./context.js";
import type { Probot } from "./probot.js";
import type { ProbotOctokit } from "./octokit/probot-octokit.js";

export type StripUndefined<T> = {
  [K in keyof T]-?: Exclude<T[K], undefined>;
};

/** @ts-ignore -- ioredis is optional; preserve this directive in declaration output. */
type IORedisOptions = import("ioredis").RedisOptions;

// Keep ioredis option types when installed, otherwise accept an options object.
export type RedisOptions = {
  [Key in keyof IORedisOptions]: IORedisOptions[Key];
};

export interface Options {
  privateKey?: string | undefined;
  githubToken?: string | undefined;
  appId?: number | string | undefined;
  Octokit?: typeof ProbotOctokit | undefined;
  log?: Logger | undefined;
  getLog?: ((options?: GetLogOptions) => Promise<Logger>) | undefined;
  redisConfig?: RedisOptions | string | undefined;
  secret?: string | undefined;
  logLevel?: LogLevel | undefined;
  logFormat?: LogFormat | undefined;
  logLevelInString?: boolean | undefined;
  logMessageKey?: string | undefined;
  sentryDsn?: string | undefined;
  port?: number | undefined;
  host?: string | undefined;
  server?: HandlerHost | undefined;
  baseUrl?: string | undefined;
  request?: RequestRequestOptions | undefined;
  webhookPath?: string | undefined;
  webhookProxy?: string | undefined;
}

// Omit the `payload`, `id`,`name` properties from the `Context` class as they are already present in the types of `WebhookEvent`
// The `Webhooks` class accepts a type parameter (`TTransformed`) that is used to transform the event payload in the form of
// WebhookEvent["payload"] & T
// Simply passing `Context` as `TTransformed` would result in the payload types being too complex for TypeScript to infer
// See https://github.com/probot/probot/issues/1388
// See https://github.com/probot/probot/issues/1815 as for why this is in a seperate type, and not directly passed to `Webhooks`
type SimplifiedObject = Omit<Context, keyof WebhookEvent>;
export type ProbotWebhooks = Webhooks<SimplifiedObject>;

export type ApplicationFunctionOptions = {
  cwd: string;
  addHandler: (handler: Handler | MiddlewareHandler) => void;
  [key: string]: unknown;
};

export type HandlerFactory = (
  app: Probot,
  options: ApplicationFunctionOptions,
) => Handler | Promise<Handler>;

export type ApplicationFunction = (
  app: Probot,
  options: ApplicationFunctionOptions,
) => void | Promise<void>;

export type Handler = (
  req: IncomingMessage,
  res: ServerResponse,
) => void | boolean | Promise<void | boolean>;

/** A framework middleware function accepted by addHandler (e.g. Express/Fastify). */
export type MiddlewareHandler = (
  req: any,
  res: any,
  next?: any,
) => void | boolean | Promise<void | boolean>;

/** Anything Probot can register HTTP handlers with, such as the Probot `Server`. */
export interface HandlerHost {
  addHandler(handler: Handler | MiddlewareHandler): void;
}

export type MiddlewareOptions = {
  probot: Probot;
  webhooksPath?: string | undefined;
  [key: string]: unknown;
};

export type OctokitOptions = NonNullable<
  ConstructorParameters<typeof ProbotOctokit>[0]
>;

export type Env = NodeJS.ProcessEnv;
