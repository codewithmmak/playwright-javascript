# Code Quality Guardrails

This document describes the automated quality checks and standards enforced by this framework.
It replaces the former root-level `GUARDRAILS.md`.

## Overview

Quality guardrails are enforced at three levels:

1. **Pre-commit (Git hooks via Husky and lint-staged)**: blocks commits with lint or format issues.
2. **Lint (ESLint)**: finds code smells, unused variables, and Playwright anti-patterns.
3. **Format (Prettier)**: enforces one code style.

Pull requests also run these checks in GitHub Actions (`.github/workflows/ci.yml`). Once branch protection is enabled on `main`, merges will require them to pass.

## Scripts

```bash
bun run lint            # ESLint over the whole repo; reports all issues
bun run lint:fix        # Auto-fix ESLint issues where possible
bun run format          # Format all JS, JSON, and Markdown with Prettier
bun run format:check    # Check formatting without changing files
bun run ci:verify       # format:check, lint, then the CI test run
```

## Pre-commit hook (Husky and lint-staged)

**What:** runs ESLint and Prettier on the files you stage, before each commit.

**Install:** `bun install` runs the `prepare` script, which activates the hook.

```bash
git add tests/dashboard/dashboard.spec.js
git commit -m "test: tighten dashboard assertions"
# Runs automatically:
#   eslint --fix tests/dashboard/dashboard.spec.js
#   prettier --write tests/dashboard/dashboard.spec.js
# If issues remain, the commit is blocked.
```

**Bypass (not recommended):** `git commit --no-verify` skips every hook.

Configuration: `.husky/pre-commit` and `.lintstagedrc.json`.

---

## ESLint

**Configuration:** `eslint.config.js` (flat config, CommonJS).

| Rule                    | Level | Purpose                                                          |
| ----------------------- | ----- | ---------------------------------------------------------------- |
| `no-console`            | warn  | Use `console.warn` or `console.error`; remove logs before commit |
| `no-unused-vars`        | error | Catch dead code and accidental assignments                       |
| `no-var`                | error | Use `const` or `let`                                             |
| `prefer-const`          | error | Mark immutable variables as `const`                              |
| `prefer-arrow-callback` | warn  | Use arrow functions in callbacks                                 |
| `eqeqeq`                | error | Use `===` instead of `==`                                        |
| `no-empty-function`     | warn  | Flag functions with no implementation                            |
| `no-duplicate-imports`  | error | Combine multiple imports from the same module                    |
| `no-only-tests`         | error | Block committed `test.only` and `describe.only`                  |

**Playwright rules** (`eslint-plugin-playwright`, recommended preset) apply to `tests/**`. They catch
`waitForTimeout`, missing `await`, weak assertions, and unsafe locators.

**Test files:** `no-unused-expressions` is off so `expect(...)` statements are allowed.

**Reporter files** (`*reporter*.js`) and config files may use `console` output.

---

## Prettier

**Configuration:** `.prettierrc.json`. Ignored paths: `.prettierignore`.

- Semicolons: enabled
- Quotes: double
- Tab width: 2 spaces
- Trailing commas: ES5
- Line length: 100 characters
- Arrow function parens: always
- Line endings: LF (enforced by `.gitattributes`)

```bash
bun run format           # Format all files
bun run format:check     # Check without modifying
bunx prettier --write path/to/file.js   # Format a single file
```

---

## Disabling a rule

Use inline comments for legitimate exceptions only. Keep them as narrow as possible.

```javascript
// Disable one rule for one line
const unused = require("something"); // eslint-disable-line no-unused-vars

// Disable for a block
/* eslint-disable no-console */
console.log("Debug info");
/* eslint-enable no-console */
```

Overusing disable comments defeats the purpose of the guardrails. Reviewers should question each one.

---

## Test naming and tags

- Name tests as an action and an expected outcome: `"Verify searching for an unknown username shows no records"`.
- Tag every test with at least one of `@smoke`, `@integration`, or `@prod`. Tags are applied with Playwright's
  `tag` option, for example `{ tag: [TAGS.SMOKE, TAGS.PROD] }`. The tag constants live in `src/config/tags.js`.
- `valid-test-tags` (from the Playwright ESLint plugin) rejects tags that do not start with `@`.

```bash
bun run test:smoke         # @smoke only
bun run test:integration   # @integration only
bun run test:prod          # @prod only
```

---

## CI quality gates

`.github/workflows/ci.yml` runs on every pull request to `main`, as three stages:

1. **Format check** (`bun run format:check`) and **Lint** (`bun run lint`) run in parallel. Each fails on its own problems.
2. **Smoke tests (dev)** (`bun run test:smoke`) runs only when both pass. It fails if a `@smoke` test fails.
3. **CI** passes only when all three succeeded. Branch protection requires this check.

All three stages must pass before merge. Do not weaken them to get a change through. If a check is wrong, fix the check in its own PR.

---

## Common issues

### `no-unused-vars` on a Playwright config import

Remove the import if the config does not use it. Otherwise use it, or prefix the name with `_`.

### `no-console` warnings in a reporter

Reporter files are exempt through the `*reporter*.js` rule. Use `console.warn` or `console.error` anywhere else.

### Commit blocked by the pre-commit hook

The hook auto-fixes what it can, then re-checks. If it still blocks:

1. Read the error messages.
2. Fix what auto-fix could not handle.
3. `git add` the files again, then `git commit`.

---

## Disabling guardrails (not recommended)

```bash
git commit --no-verify                 # Skip hooks for one commit
git config --unset core.hooksPath      # Stop using the Husky hooks in this clone
```

Removing hooks removes every local quality gate. CI still runs the checks.

---

## Future enhancements

- [ ] Coverage thresholds for the page objects and fixtures
- [ ] Commit message linting (semantic commits)
- [ ] Dependency vulnerability scanning in CI
- [ ] Test duration budgets reported in `reports/monocart`

---

## Support

1. Check this document.
2. Run `bun run lint:fix` and `bun run format` to resolve automatic issues.
3. Read the rule comments in `eslint.config.js`.
4. Open an issue with the blocked command and its full output.
