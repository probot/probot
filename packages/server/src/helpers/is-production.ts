import type { Env } from "@probot/app/internal";

export function isProduction(env?: Env) {
  return (env ?? process.env).NODE_ENV === "production";
}
