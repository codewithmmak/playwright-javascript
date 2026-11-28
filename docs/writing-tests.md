# Writing tests

This guide covers how to add a test or page object that matches the framework's rules.

## Checklist for a new test

- [ ] The spec is in `tests/<area>/<name>.spec.js`.
- [ ] It imports `test` and `expect` from `src/fixtures`, not from `@playwright/test`.
- [ ] Every test has at least one tag from `src/config/tags.js`.
- [ ] The title is an action and an expected outcome: `Verify invalid credentials show an alert and do not log in`.
- [ ] Selectors live in a page object, not in the spec.
- [ ] Assertions are in the spec, and each one checks a visible outcome.
- [ ] No `waitForTimeout` or other fixed sleep.
- [ ] The test does not depend on another test running first.
- [ ] Data comes from `src/data` or from environment variables. Nothing is hard-coded.
- [ ] `bun run lint` and `bun run format:check` pass.

## A complete example

```javascript
// tests/dashboard/dashboard.spec.js
const { test, expect } = require("../../src/fixtures");
const { TAGS } = require("../../src/config/tags");

test.describe("Dashboard", () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.open();
  });

  test(
    "Verify dashboard title and breadcrumb",
    { tag: [TAGS.SMOKE, TAGS.PROD] },
    async ({ page, dashboardPage, testData }) => {
      await expect(page).toHaveTitle(testData.dashboard.title);
      await expect(dashboardPage.breadcrumb).toHaveText(testData.dashboard.breadcrumb);
    }
  );
});
```

## Adding a page object

```javascript
// src/pages/ReportsPage.js
const { BasePage } = require("./BasePage");

class ReportsPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.exportButton = page.getByRole("button", { name: "Export" });
  }

  async exportReport() {
    await this.exportButton.click();
  }
}

module.exports = { ReportsPage };
```

Then expose it as a fixture in `src/fixtures/index.js`, next to the other page fixtures. Specs receive the object
through the fixture argument, so they never construct page objects by hand.

## Locator order

Pick the first option that works for the element:

1. `getByRole("button", { name })`, `getByRole("link", { name })`, `getByRole("heading", { name })`
2. `getByLabel(...)`, `getByPlaceholder(...)`
3. `getByText(...)` for static text
4. A stable attribute such as `data-testid`, when the team has added one
5. A class-based selector, only with a comment that explains why no better option exists

Avoid XPath, generated class names, and selectors that depend on the position of elements.

## Waiting

Playwright waits automatically for elements to be actionable and for web-first assertions to pass. Use the built-in
waits:

```javascript
await expect(locator).toBeVisible(); // waits up to expect.timeout
await page.waitForURL(/dashboard/); // waits for navigation
```

Do not add `waitForTimeout`. The `playwright/no-wait-for-timeout` lint rule rejects it.

## Test steps

Group a long test into named steps. A failure report then shows which step failed:

```javascript
await test.step("navigating back shows the login form again", async () => {
  await page.goBack();
  await expect(loginPage.usernameInput).toBeVisible();
});
```

## Keeping tests independent

- Each test gets a fresh browser context from Playwright. Do not rely on state left by a previous test.
- The `authenticated` project starts with a saved session. A test may rely on being logged in, but not on what another
  test did after logging in.
- A test that creates a record must also remove it, or create a record whose name is unique to that run.
- See [test data](test-data.md) for the full rules.

## Lint rules that matter here

| Rule                                  | Why                                                      |
| ------------------------------------- | -------------------------------------------------------- |
| `playwright/no-wait-for-timeout`      | fixed waits make tests slow and flaky                    |
| `playwright/missing-playwright-await` | a missing `await` lets a test pass before the check runs |
| `playwright/valid-expect`             | catches invalid assertions                               |
| `playwright/no-conditional-in-test`   | branching in a test hides which path ran                 |
| `no-only-tests/no-only-tests`         | blocks a committed `test.only`                           |
