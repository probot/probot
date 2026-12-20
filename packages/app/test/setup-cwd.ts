// Tests resolve fixtures, package.json, etc. relative to the package root.
// When vitest is started from the monorepo root, the working directory is
// the repository root, so switch to this package's directory first.
process.chdir(new URL("..", import.meta.url).pathname);
