import { defaultServerConditions } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // Resolve sibling @probot/* workspace packages to their TypeScript sources
  // (the "@probot/source" export condition) instead of their built lib/ output.
  ssr: {
    resolve: {
      conditions: ["@probot/source", ...defaultServerConditions],
    },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          include: ["test/**/*.test.ts"],
          exclude: ["test/fixtures/**"],
          setupFiles: ["test/setup-cwd.ts"],
          isolate: false,
          fileParallelism: true,
        },
      },
    ],
    coverage: {
      provider: "v8",
      exclude: ["test/**"],
    },
  },
});
