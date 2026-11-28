# Sauce Labs cloud execution

The suite can run on Sauce Labs through [saucectl](https://docs.saucelabs.com/web-apps/automated-testing/playwright/).
The configuration is `.sauce/config.yml`. It is checked locally before any run.

## Status

| Part                             | State                                                               |
| -------------------------------- | ------------------------------------------------------------------- |
| Configuration file and validator | written and checked locally with `bun run sauce:check`              |
| Run on Sauce Labs                | **not yet verified**: no run has completed against a Sauce account  |
| Setup project and saved session  | **not supported**: the first suite runs only logged-out login tests |

Until a first Sauce run succeeds, treat this integration as configuration written from the Sauce documentation.

## What it runs

One suite, `login-smoke-chromium`: the `@smoke` tests in `tests/auth/login.spec.js` in Chromium. These tests start
logged out, so they need no saved session, and no Sauce-side session handling is required.

The `authenticated` project is not included. It depends on the `setup` project, which saves a browser session. Sauce's
documentation does not confirm that project dependencies or saved sessions work there. Add the authenticated suite only
after a successful first run.

## Versions

- `playwright.version: package.json` tells saucectl to use the Playwright version in `package.json` (currently 1.65.1).
- Sauce's documentation lists supported Playwright versions, and at the time of writing its table ends at 1.63.0.
  If a run rejects 1.65.1, pin a supported version in `.sauce/config.yml`, for example `version: 1.63.0`. Tests written
  for 1.65.1 may then behave differently, so run the smoke suite locally on the same version first.

## Setup

1. Install saucectl (it is a dev dependency, so `bun install` provides it).
2. Create a Sauce Labs account and an access key.
3. Add `SAUCE_USERNAME` and `SAUCE_ACCESS_KEY` to the `dev` GitHub Environment, or export them locally:
   ```bash
   export SAUCE_USERNAME=<username>
   export SAUCE_ACCESS_KEY=<access key>
   ```
   Never commit either value. Locally, `.env` is also git-ignored.
4. Validate the configuration:
   ```bash
   bun run sauce:check
   ```

## Running

- Locally: `bun run sauce:run`
- In GitHub Actions: the **Sauce Labs** workflow (`.github/workflows/sauce.yml`), run manually from the Actions tab.

The workflow runs `sauce:check` first. If the configuration is invalid, the run stops before it contacts Sauce Labs.

## Limits of the validator

`scripts/sauce-check.js` checks the required fields, that `configFile` and literal test paths exist, and that the
version file exists. It does not contact Sauce Labs, so it cannot prove the run will succeed.

## Removed

`saucelabs.config.js` was removed. It copied webdriver.io-style keys (`user`, `key`, `region`, `capabilities`,
`services`) onto a Playwright configuration, and Playwright ignores those keys. No test had ever run on Sauce through it.
