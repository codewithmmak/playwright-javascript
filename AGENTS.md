# Agent And Steering Guide

## Objective

Keep AI-generated changes reliable, testable, and aligned with framework standards.

## Guardrails

- Prefer small, focused changes.
- Do not weaken lint, formatting, or test gates.
- Avoid brittle selectors and hard sleeps.
- Keep page objects interaction-focused and reusable. Assertions belong in specs.
- Keep tests assertion-driven and outcome-focused.
- Never commit credentials, session files (`playwright/.auth/`), or reports (`reports/`).

## Required Checks Before Merge

1. `bun run format:check`
2. `bun run lint`
3. `bun run test:smoke` (the full suite runs nightly; see `docs/ci-cd.md`)

## Repository Conventions

- Tests: `tests/**/*.spec.js`. The login setup is `tests/auth/auth.setup.js`.
- Tags: `@smoke`, `@integration`, `@prod`. Constants live in `src/config/tags.js`. Every test needs at least one tag.
- Environments: `config/environments/<env>.json` (base URL and read-only flag). Select one with `TEST_ENV`.
- Test data: static application data in `src/data/`. Credentials come only from environment variables.
- Page objects: `src/pages/`, one class per page, extending `BasePage`.
- Fixtures: `src/fixtures/index.js`. Import `test` and `expect` from there, not from `@playwright/test`.
- Reports: everything is written under `reports/` (Monocart, HTML, JUnit, traces).

## Production Rule

`@prod` tests are the only tests allowed in production. They must be read-only: no records created, changed, or
deleted, and no failed logins that could lock an account. The fixture guard in `src/fixtures/index.js` enforces this.

## Documentation Rule

If scripts, execution behavior, environments, tags, or quality gates change, update `README.md` and the relevant file in
`docs/` in the same PR. The guardrails live in `docs/guardrails.md`.
