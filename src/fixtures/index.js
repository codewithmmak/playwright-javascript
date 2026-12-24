const base = require("@playwright/test");
const { loadEnvironment } = require("../config/environment");
const { TAGS } = require("../config/tags");
const { LoginPage } = require("../pages/LoginPage");
const { DashboardPage } = require("../pages/DashboardPage");
const { AdminUsersPage } = require("../pages/AdminUsersPage");
const { PimEmployeesPage } = require("../pages/PimEmployeesPage");
const testData = require("../data/orangehrm");

// Name of the project that logs in and saves the session. It is a prerequisite, not a test.
const SETUP_PROJECT = "setup";

/**
 * Project fixtures for every spec. Import `test` and `expect` from here, not from @playwright/test.
 */
const test = base.test.extend({
  /** Active environment (TEST_ENV). Loaded once per worker. */
  env: [
    // eslint-disable-next-line no-empty-pattern
    async ({}, use) => {
      await use(loadEnvironment());
    },
    { scope: "worker" },
  ],

  /** Demo credentials from the environment. Only tests that request this fixture need them. */
  // eslint-disable-next-line no-empty-pattern
  credentials: async ({}, use) => {
    const username = process.env.E2E_USERNAME;
    const password = process.env.E2E_PASSWORD;
    if (!username || !password) {
      throw new Error(
        "Set E2E_USERNAME and E2E_PASSWORD (see .env.example). They are never read from files in the repo."
      );
    }
    await use({ username, password });
  },

  /** Static application data (routes and expected text). */
  // eslint-disable-next-line no-empty-pattern
  testData: async ({}, use) => {
    await use(testData);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  adminUsersPage: async ({ page }, use) => {
    await use(new AdminUsersPage(page));
  },

  pimEmployeesPage: async ({ page }, use) => {
    await use(new PimEmployeesPage(page));
  },

  /**
   * Automatic guard. In a read-only environment (production), any test that is not tagged
   * @prod fails before it starts. It backs up the config filter in playwright.config.js, which
   * is the primary control. A --grep on the command line cannot widen the selection.
   */
  prodGuard: [
    async ({ env }, use, testInfo) => {
      const isSetup = testInfo.project.name === SETUP_PROJECT;
      if (env.readOnly && !isSetup && !testInfo.tags.includes(TAGS.PROD)) {
        throw new Error(
          `Refusing to run "${testInfo.title}" in ${env.name}: only tests tagged ${TAGS.PROD} may run in a read-only environment.`
        );
      }
      await use();
    },
    { auto: true },
  ],
});

module.exports = {
  test,
  expect: base.expect,
};
