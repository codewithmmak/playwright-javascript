# Claude Code instructions

The shared rules for this repository are in @AGENTS.md. Follow them.

## Commands (Bun, not npm)

- Install: `bun install`. Use `bun.lock`; do not create `package-lock.json`.
- Run a script: `bun run <script>`. Use `bunx` for a package binary, for example `bunx playwright test --list`.
- Before proposing a change as done: `bun run format:check`, `bun run lint`, and `bun run test:smoke` (with credentials in
  the environment).
- Do not run `npx`. The pre-commit hook and CI use Bun.

## Safety

- Never run tests against `TEST_ENV=production` without asking first. Production runs use only `@prod` tests.
- Never print, log, or commit `E2E_USERNAME`, `E2E_PASSWORD`, `.env`, or `playwright/.auth/`.
- Do not edit `.agents/`, `.claude/`, `.kiro/`, or `.aidlc-rule-details/`. They are vendored copies.
- Reports are generated into `reports/`. Do not commit them.

## Where things are

- Tests: `tests/`. Page objects: `src/pages/`. Fixtures: `src/fixtures/index.js`.
- Environments: `config/environments/`. Tags: `src/config/tags.js`. Test data: `src/data/`.
- Docs: `docs/`. Keep them in step with any change to scripts, environments, tags, or quality gates.
