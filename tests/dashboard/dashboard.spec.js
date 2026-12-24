const { test, expect } = require("../../src/fixtures");
const { TAGS } = require("../../src/config/tags");

test.describe("Dashboard", () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.open();
  });

  test(
    "Verify authenticated users land on the Dashboard page",
    { tag: [TAGS.SMOKE, TAGS.PROD] },
    async ({ page, dashboardPage, testData, env }) => {
      await expect(page).toHaveURL(env.url(testData.routes.dashboard));
      await expect(page).toHaveTitle(testData.dashboard.title);
      await expect(dashboardPage.breadcrumb).toHaveText(testData.dashboard.breadcrumb);
    }
  );

  test(
    "Verify primary OrangeHRM modules are available in the main navigation",
    { tag: [TAGS.SMOKE, TAGS.PROD] },
    async ({ dashboardPage }) => {
      for (const moduleName of ["Admin", "PIM", "Leave", "Time", "Recruitment"]) {
        await expect(dashboardPage.moduleLink(moduleName)).toBeVisible();
      }
    }
  );
});
