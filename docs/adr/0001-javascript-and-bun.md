# 0001: JavaScript and Bun for the framework

Status: accepted

## Context

The framework started as a JavaScript Playwright suite managed with npm. The existing code is JavaScript. The project
also carried dependencies that no script used (for example `copyfiles` and `npm-check-updates`).

## Decision

- **Language:** plain JavaScript in CommonJS, as before. Editor hints come from JSDoc comments and `// @ts-check`.
  The project does not use a TypeScript toolchain.
- **Package manager and script runner:** Bun. Dependencies are locked in `bun.lock`, and scripts run with `bun run`.
- **Test runtime:** Playwright runs on Node. Bun is not used to execute Playwright (`bun --bun playwright` is not used).

## Consequences

- Easier: faster installs, one lockfile, and a smaller set of direct dependencies.
- Easier: no compile step, so a new contributor can read and run any file directly.
- Harder: Playwright is supported on Node, not Bun, so Node 20 or later is still required. The prerequisites say so.
- Harder: without TypeScript, type errors surface at run time. JSDoc types and the lint rules reduce this, but they do
  not replace a compiler. Revisit this decision if the suite grows large enough to need it.
