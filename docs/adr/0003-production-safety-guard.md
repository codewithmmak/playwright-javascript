# 0003: Layered protection for production runs

Status: accepted

## Context

The same suite runs against dev, QA, staging, and production. Some tests create records, change settings, or attempt
failed logins that can lock an account. Running those in production could change real data or lock real users. A single
safeguard can fail if someone edits it, so the protection should not depend on one line of configuration.

## Decision

Protect production with three independent layers:

1. **Configuration:** when `readOnly` is true in the environment file, `playwright.config.js` sets `grep: /@prod/`.
   Only `@prod` tests are selected.
2. **Fixture guard:** an automatic fixture in `src/fixtures/index.js` runs for every test. In a read-only environment,
   it fails any test that is not tagged `@prod`, except the setup project. It backs up layer 1 if that filter is removed
   or changed. A `--grep` on the command line cannot widen the selection, because Playwright combines it with the config
   filter.
3. **Test rules:** `@prod` tests must be read-only: no creation, change, or deletion, and no failed logins. This is a
   rule for authors and reviewers, documented in [tagging](../tagging.md). The framework cannot check it automatically.

## Consequences

- Easier: an accidental run of the full suite against production selects only read-only tests.
- Easier: a developer who passes `--grep "@integration"` against production gets only the `@prod` tests that match it.
  Checked: `TEST_ENV=production` with `--grep @integration` ran 4 tests (setup and three `@integration @prod` tests).
- Harder: each new `@prod` test needs review against the rules. The guard cannot tell whether a test writes data.
- Harder: a required-reviewer rule on the `production` GitHub Environment can delay scheduled runs. See
  [CI/CD](../ci-cd.md).
