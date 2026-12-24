# Playwright JavaScript Test Framework

End-to-end tests for the public [OrangeHRM demo](https://opensource-demo.orangehrmlive.com) using
[Playwright](https://playwright.dev), JavaScript, and [Bun](https://bun.sh). The framework uses Page
Objects, isolated fixtures, tagged suites, environment configuration, and Monocart reporting.

## Framework principles

- **Page Object Model:** locators and user actions live in `src/pages/`; assertions stay in specs.
- **Reusable fixtures:** import `test` and `expect` from `src/fixtures`.
- **Separated test data:** application routes and expected values live in `src/data/`; credentials
  come only from environment variables.
- **Safe coverage:** avoid account-lockout and destructive scenarios against the shared public demo.
- **Tags:** `@smoke`, `@integration`, and `@prod`; production-tagged tests must remain read-only.
- **Quality gates:** Prettier, ESLint with Playwright rules, Husky, GitHub Actions, and
  Monocart/HTML/JUnit reports.

## Quick start

**Prerequisites:** [Bun](https://bun.sh) 1.1 or later, Node.js 20 or later, and Git.

```bash
bun install
bunx playwright install chromium
cp .env.example .env
# Set E2E_USERNAME and E2E_PASSWORD in .env for authenticated tests.
bun run test:smoke
bun run report:monocart
```

On Windows PowerShell, use `copy .env.example .env`.

## Current test coverage

| Module         | Status      | Coverage                                                                           |
| -------------- | ----------- | ---------------------------------------------------------------------------------- |
| Authentication | Implemented | Login page, required-field validation, password masking, password-reset navigation |
| Dashboard      | Implemented | Authenticated landing page and primary module navigation                           |
| Admin          | Implemented | System Users workspace and read-only username search                               |
| PIM            | Implemented | Employee Information workspace and read-only employee ID search                    | Implemented | Employee Information workspace and read-only employee ID search            |

The public demo uses shared data that may be reset or changed. Tests should prefer stable, read-only
assertions. Do not add employee creation, editing, deletion, or other data-changing tests unless
isolated test data and reliable cleanup are available.

## Commands

| Command                                   | Purpose                                         |
| ----------------------------------------- | ----------------------------------------------- |
| `bun run test`                            | Run the full suite in the selected environment |
| `bun run test:smoke`                      | Run tests tagged `@smoke`                      |
| `bun run test:integration`                | Run tests tagged `@integration`                |
| `bun run test:prod`                       | Run read-only tests tagged `@prod`             |
| `bun run test:headed`                     | Run with a visible browser                     |
| `bun run test:ci`                         | Clean reports and run the suite                |
| `bun run lint` / `bun run lint:fix`       | Run ESLint / apply safe fixes                  |
| `bun run format` / `bun run format:check` | Format / check formatting                      |
| `bun run report:html`                     | Open the Playwright HTML report                |
| `bun run report:monocart`                 | Open the Monocart report                       |
| `bun run clean`                            | Delete generated reports                       | Delete generated reports                    |

## Project structure

```
.
├── config/environments/     Environment base URLs and safety flags
├── src/
│   ├── config/              Environment loader, tags, shared paths
│   ├── data/                OrangeHRM routes and expected values
│   ├── fixtures/            Playwright fixtures and production guard
│   ├── pages/               Reusable page objects
│   └── reporters/           Custom reporter
├── tests/
│   ├── auth/                Login page and authentication setup
│   ├── dashboard/           Dashboard regression tests
│   ├── admin/               Admin regression tests
│   └── pim/                 PIM regression tests
├── scripts/                 CI/report helper scripts
├── docs/                    Framework and test authoring guides
├── playwright.config.js
└── .github/workflows/       CI, nightly, audit and optional Sauce Labs
```

## Test authoring rules

- Every test has at least one tag from `src/config/tags.js`.
- Every spec imports the shared fixtures from `src/fixtures`.
- Prefer role, label, and placeholder locators; explain any necessary CSS selector.
- Keep assertions in specs and page objects focused on interactions.
- Avoid fixed sleeps, shared mutable state, and dependencies between tests.
- Keep credentials, browser state, and reports out of Git.
- Do not tag a test `@prod` unless it is demonstrably read-only.

See [AGENTS.md](AGENTS.md) and the [documentation index](docs/README.md) before changing the
framework.

## Reports and CI

Generated output is written under `reports/`: Monocart HTML, Playwright HTML, JUnit XML, traces,
and failure screenshots. GitHub Actions runs formatting, lint, and smoke checks on pull requests.
Nightly and production workflows are configured separately; because the current environment files
are placeholders for the same public demo, do not treat their labels as independent deployment
environments.

## License

MIT. See [LICENSE](LICENSE).
