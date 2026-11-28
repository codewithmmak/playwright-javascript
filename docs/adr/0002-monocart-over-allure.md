# 0002: Monocart instead of Allure for reports

Status: accepted

## Context

The framework reported with `allure-playwright` and `allure-commandline`. The `allure-commandline` package needs a Java
runtime, and the report needs a separate generate-and-open step. The CI workflow did not upload Allure results, so a
report from a CI run was not available. Allure output also went to `allure-results` and `allure-report` at the root,
next to Playwright's own folders.

## Decision

Use [Monocart Reporter](https://github.com/cenfun/monocart-reporter) for the main report. It produces a single static
HTML file, with no Java dependency and no separate generate step. All report output goes under `reports/`, together with
Playwright's HTML report, traces, and the JUnit file for CI.

Allure packages, scripts, and documentation are removed.

## Consequences

- Easier: one command produces a browsable report. The report is a static file that CI can upload as an artifact.
- Easier: a single folder (`reports/`) holds all output and is git-ignored.
- Harder: Allure history and its trend charts are not migrated. Reports from before this change are not comparable.
- Harder: Monocart is a newer dependency for the team. The version is pinned in `bun.lock`, and Renovate updates it in a
  grouped pull request when needed.
