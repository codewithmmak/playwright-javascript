# Playwright JavaScript Test Automation Framework

[![CI](https://github.com/codewithmmak/playwright-javascript/actions/workflows/ci.yml/badge.svg)](https://github.com/codewithmmak/playwright-javascript/actions/workflows/ci.yml)
[![Playwright](https://img.shields.io/badge/Playwright-Test%20Automation-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ESM-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Bun](https://img.shields.io/badge/Runtime-Bun-000000?logo=bun&logoColor=white)](https://bun.sh/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A reusable **Playwright test automation framework in JavaScript** for browser-based end-to-end (E2E) testing. It demonstrates a maintainable test architecture with the **Page Object Model (POM)**, shared fixtures, tagged test suites, environment configuration, accessibility checks, and HTML test reporting.

The example application under test is the public [OrangeHRM demo](https://opensource-demo.orangehrmlive.com). Use this repository as a starting point for learning Playwright with JavaScript, building UI automation suites, or adapting a structured E2E testing framework for your own application.

## Why use this framework?

- **Structured Playwright architecture:** Page Objects, reusable fixtures, separated test data, and clear test boundaries.
- **JavaScript-first setup:** Playwright Test with Bun for dependency management and script execution.
- **Organized test suites:** Authentication, Dashboard, Admin, and PIM coverage with `@smoke`, `@integration`, and `@prod` tags.
- **Multiple environment configuration:** Environment-specific configuration for dev, QA, staging, and production targets.
- **Useful test reports:** Monocart HTML, Playwright HTML, JUnit XML, traces, and failure screenshots.
- **Quality checks:** ESLint, Prettier, Husky, and GitHub Actions CI.
- **Accessibility testing support:** axe-core integration for accessibility-oriented browser checks.
- **Optional cloud execution:** Sauce Labs configuration and helper scripts.
- **Safer demo testing:** Read-only coverage principles for a shared public test application.

## Technology stack

| Area | Tools |
| --- | --- |
| Browser automation | [Playwright](https://playwright.dev/) and Playwright Test |
| Language | JavaScript |
| Runtime and package manager | [Bun](https://bun.sh/) |
| Design pattern | Page Object Model (POM) |
| Test architecture | Shared fixtures, test data, environment configuration |
| Reporting | Monocart, Playwright HTML, JUnit |
| Code quality | ESLint, Prettier, Husky |
| Accessibility | axe-core / `@axe-core/playwright` |
| CI/CD | GitHub Actions |
| Optional cross-browser cloud testing | Sauce Labs |

## Quick start

### Prerequisites

- [Bun](https://bun.sh/) 1.1 or later
- Node.js 20 or later
- Git

### Install

```bash
git clone https://github.com/codewithmmak/playwright-javascript.git
cd playwright-javascript
bun install
bunx playwright install chromium
```

### Configure credentials

Copy the example environment file and provide credentials for the OrangeHRM demo account in your local `.env` file:

```bash
cp .env.example .env
```

Set `E2E_USERNAME` and `E2E_PASSWORD` in `.env`. Never commit real credentials or authentication state.

On Windows PowerShell, use `copy .env.example .env`.

### Run your first smoke tests

```bash
bun run test:smoke
```

Open the Monocart report after a run:

```bash
bun run report:monocart
```

## Current test coverage

- **Authentication:** Login page, required-field validation, password masking, password-reset navigation, and successful session setup.
- **Dashboard:** Authenticated landing page and primary module navigation.
- **Admin:** System Users workspace and read-only username search.
- **PIM:** Employee Information workspace and read-only employee ID search.

The OrangeHRM demo is a shared public environment; its data may be reset or changed. Tests should prefer stable, read-only assertions. Do not add employee creation, editing, deletion, or other data-changing tests unless isolated test data and reliable cleanup are available.

## Common commands

| Command | Purpose |
| --- | --- |
| `bun run test` | Run the full suite in the selected environment |
| `bun run test:smoke` | Run tests tagged `@smoke` |
| `bun run test:integration` | Run tests tagged `@integration` |
| `bun run test:prod` | Run read-only tests tagged `@prod` |
| `bun run test:headed` | Run tests with a visible browser |
| `bun run test:ci` | Clean reports and run the suite |
| `bun run lint` | Run ESLint |
| `bun run format:check` | Check Prettier formatting |
| `bun run report:html` | Open the Playwright HTML report |
| `bun run report:monocart` | Open the Monocart report |
| `bun run clean` | Delete generated reports |

## Project structure

```text
.
├── config/environments/     Environment base URLs and safety flags
├── src/
│   ├── config/              Environment loader, tags, shared paths
│   ├── data/                OrangeHRM routes and expected values
│   ├── fixtures/            Playwright fixtures and production guard
│   ├── pages/               Page Object Model classes
│   └── reporters/           Custom reporter
├── tests/
│   ├── auth/                Login and authentication tests
│   ├── dashboard/           Dashboard tests
│   ├── admin/               Admin tests
│   └── pim/                 PIM tests
├── scripts/                 CI and report helper scripts
├── docs/                    Framework and test authoring guides
├── playwright.config.js
└── .github/workflows/       CI, nightly, audit, and optional Sauce Labs
```

## Test authoring guidelines

- Give every test at least one tag from `src/config/tags.js`.
- Import the shared `test` and `expect` fixtures from `src/fixtures`.
- Prefer role, label, and placeholder locators; explain any necessary CSS selector.
- Keep assertions in specs and reusable interactions in Page Objects.
- Avoid fixed sleeps, shared mutable state, and dependencies between tests.
- Keep credentials, browser state, and generated reports out of Git.
- Do not tag a test `@prod` unless it is demonstrably read-only.

Start with [AGENTS.md](AGENTS.md) and the [documentation index](docs/README.md) before changing the framework.

## CI and test reports

GitHub Actions runs formatting, lint, and smoke checks on pull requests and pushes to `main`. Nightly and production workflows are configured separately. Test output is written under `reports/`, including Monocart HTML, Playwright HTML, JUnit XML, traces, and failure screenshots.

The current environment files are configuration targets for the same public OrangeHRM demo; their labels do not represent separate deployed application environments.

## Documentation

- [Getting started](docs/getting-started.md)
- [Framework architecture](docs/architecture.md)
- [Environment configuration](docs/environments.md)
- [Writing Playwright tests](docs/writing-tests.md)
- [Test tagging](docs/tagging.md)
- [Test reporting](docs/reporting.md)
- [CI/CD workflows](docs/ci-cd.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Sauce Labs](docs/sauce-labs.md)

See the [full documentation index](docs/README.md) for all guides.

## Contributing

Issues and pull requests are welcome. Please follow the test authoring guidelines and keep tests against the shared OrangeHRM demo safe and read-only. Run formatting, lint, and the relevant tests before opening a pull request.

## License

This project is licensed under the [MIT License](LICENSE).
