const { test, expect } = require("./fixtures/testFixtures");
const { LoginPage } = require("./page-objects/LoginPage");
const { DashboardPage } = require("./page-objects/DashboardPage");
const { AdminUsersPage } = require("./page-objects/AdminUsersPage");

test.describe("Admin User Search Tests", () => {
  test.beforeEach(async ({ page, testData, credentials }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate(testData.app.baseUrl + testData.app.loginPath);
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(testData.app.baseUrl + testData.app.dashboardPath);
  });

  test("@smoke @critical Verify signed-in user can open Admin and find a system user", async ({
    page,
    testData,
  }) => {
    const dashboard = new DashboardPage(page);
    const adminUsers = new AdminUsersPage(page);

    await dashboard.openModule("Admin");

    await expect(page).toHaveURL(testData.app.baseUrl + testData.app.adminUsersPath);
    await expect(page.getByRole("heading", { name: testData.adminUsers.heading })).toBeVisible();

    await adminUsers.searchByUsername(testData.adminUsers.searchUsername);

    await expect(adminUsers.recordsCount).toBeVisible();
    await expect(adminUsers.resultRows.first()).toContainText(testData.adminUsers.searchUsername);
  });

  test("@regression Verify searching for an unknown username shows no records", async ({
    page,
    testData,
  }) => {
    const dashboard = new DashboardPage(page);
    const adminUsers = new AdminUsersPage(page);

    await dashboard.openModule("Admin");
    await adminUsers.searchByUsername(testData.adminUsers.unknownUsername);

    await expect(adminUsers.noRecords).toBeVisible();
    await expect(adminUsers.resultRows).toHaveCount(0);
  });
});
