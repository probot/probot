import { loadEnv } from "@probot/server/internal";

interface ApplyEnvOptions {
  path?: string;
}

export function applyEnv(options: ApplyEnvOptions = {}): void {
  const env = loadEnv(options);
  Object.assign(process.env, env);
}
