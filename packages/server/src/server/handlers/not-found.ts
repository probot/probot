import type { Handler } from "@probot/app/internal";

export const notFoundHandler: Handler = (_req, res) => {
  if (res.headersSent) {
    return false;
  }
  res.writeHead(404).end();
  return true;
};
