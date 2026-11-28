# 0003: Layered protection for production runs

Status: accepted

## Context

The same suite runs against dev, QA, staging, and production. Some tests create records, change settings, or attempt
failed logins that can lock an account. Running those in production could change real data or lock real users. A single
safeguard can be bypassed, for example by a `--grep` on the command line.

## Decision

Protect production with three independent layers:

1. **Configuration:** when `readOnly` is true in the environment file, `playwright.config.js` sets `grep: /@prod/`.
   Only `@prod` tests are selected.
2. **Fixture guard:** an automatic fixture in `src/fixtures/index.js` runs for every test. In a read-only environment,
   it fails any test that is not tagged `@prod`, except the setup project. This catches a `--grep` override.
3. **Test rules:** `@prod` tests must be read-only: no creation, change, or deletion, and no failed logins. This is a
   rule for authors and reviewers, documented in [tagging](../tagging.md). The framework cannot check it automatically.

## Consequences

- Easier: an accidental run of the full suite against production selects only read-only tests.
- Easier: a developer who passes `--grep "@integration"` by mistake gets a clear failure, not a changed record.
- Harder: each new `@prod` test needs review against the rules. The guard cannot tell whether a test writes data.
- Harder: a required-reviewer rule on the `production` GitHub Environment can delay scheduled runs. See
  [CI/CD](../ci-cd.md).
