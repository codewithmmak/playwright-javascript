const { test, expect } = require("./fixtures/testFixtures");
const { LoginPage } = require("./page-objects/LoginPage");
const { DashboardPage } = require("./page-objects/DashboardPage");

test.describe("Dashboard Tests", () => {
  test.beforeEach(async ({ page, testData, credentials }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate(testData.app.baseUrl + testData.app.loginPath);
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(testData.app.baseUrl + testData.app.dashboardPath);
  });

  test("@smoke Verify dashboard title and breadcrumb after sign-in", async ({ page, testData }) => {
    const dashboard = new DashboardPage(page);

    await expect(page).toHaveTitle(testData.dashboard.title);
    await expect(dashboard.breadcrumb).toHaveText(testData.dashboard.breadcrumb);
  });

  test("@regression Verify main menu lists all modules", async ({ page, testData }) => {
    const dashboard = new DashboardPage(page);

    await expect(dashboard.menuItems).toHaveText(testData.dashboard.menuItems);
  });
});
