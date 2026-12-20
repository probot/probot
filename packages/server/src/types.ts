import type { RequestRequestOptions } from "@octokit/types";
import type { EmitterWebhookEvent as WebhookEvent } from "@octokit/webhooks";
import type { Logger } from "pino";
import type { Options as LoggingOptions } from "pino-http";
import type { GetLogOptions, Probot } from "@probot/app/internal";
import type { SmeeClientModule } from "./helpers/webhook-proxy.js";

export type ServerOptions = {
  cwd?: string | undefined;
  log?: Logger | undefined;
  getLog?: ((options?: GetLogOptions) => Promise<Logger>) | undefined;
  port?: number | undefined;
  host?: string | undefined;
  webhookPath?: string | undefined;
  webhookProxy?: string | undefined;
  loadSmeeClient?: (() => Promise<SmeeClientModule>) | undefined;

  enablePing?: boolean | undefined;
  enableNotFound?: boolean | undefined;
  enableStaticFiles?: boolean | undefined;

  Probot: typeof Probot;
  loggingOptions?: LoggingOptions;
  request?: RequestRequestOptions | undefined;
};

export type PackageJson = {
  name?: string | undefined;
  version?: string | undefined;
  description?: string | undefined;
  homepage?: string | undefined;
  repository?: string | undefined;
  engines?:
    | {
        [key: string]: string;
      }
    | undefined;
};

type ManifestPermissionValue = "read" | "write" | "none";
type ManifestPermissionScope =
  | "actions"
  | "checks"
  | "contents"
  | "deployments"
  | "id-token"
  | "issues"
  | "discussions"
  | "packages"
  | "pages"
  | "pull-requests"
  | "repository-projects"
  | "security-events"
  | "statuses";

export type Manifest = {
  /**
   * The name of the GitHub App.
   */
  name?: string;
  /**
   * __Required.__ The homepage of your GitHub App.
   */
  url: string;
  /**
   * The configuration of the GitHub App's webhook.
   */
  hook_attributes?: {
    /*
     * __Required.__ The URL of the server that will receive the webhook POST requests.
     */
    url: string;
    /*
     * Deliver event details when this hook is triggered, defaults to true.
     */
    active?: boolean;
  };
  /**
   * The full URL to redirect to after a user initiates the registration of a GitHub App from a manifest.
   */
  redirect_url?: string;
  /**
   * A full URL to redirect to after someone authorizes an installation. You can provide up to 10 callback URLs.
   */
  callback_urls?: string[];
  /**
   * A full URL to redirect users to after they install your GitHub App if additional setup is required.
   */
  setup_url?: string;
  /**
   * A description of the GitHub App.
   */
  description?: string;
  /**
   * Set to `true` when your GitHub App is available to the public or `false` when it is only accessible to the owner of the app.
   */
  public?: boolean;
  /**
   * The list of events the GitHub App subscribes to.
   */
  default_events?: WebhookEvent[];
  /**
   * The set of permissions needed by the GitHub App. The format of the object uses the permission name for the key (for example, `issues`) and the access type for the value (for example, `write`).
   */
  default_permissions?:
    | "read-all"
    | "write-all"
    | Record<ManifestPermissionScope, ManifestPermissionValue>;
  /**
   * Set to `true` to request the user to authorize the GitHub App, after the GitHub App is installed.
   */
  request_oauth_on_install?: boolean;
  /**
   * Set to `true` to redirect users to the setup_url after they update your GitHub App installation.
   */
  setup_on_update?: boolean;
};
