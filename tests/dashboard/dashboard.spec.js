const { test, expect } = require("../../src/fixtures");
const { TAGS } = require("../../src/config/tags");

// Runs in the `authenticated` project: the saved session from auth.setup.js is already loaded.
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

  test(
    "Verify main menu lists all modules",
    { tag: [TAGS.INTEGRATION, TAGS.PROD] },
    async ({ dashboardPage, testData }) => {
      await expect(dashboardPage.menuItems).toHaveText(testData.dashboard.menuItems);
    }
  );
});
