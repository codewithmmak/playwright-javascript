const { test, expect } = require("../../src/fixtures");
const { TAGS } = require("../../src/config/tags");

test.describe("Admin: system users", () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.open();
    await dashboardPage.openModule("Admin");
  });

  test(
    "Verify Admin opens the System Users workspace",
    { tag: [TAGS.SMOKE, TAGS.PROD] },
    async ({ page, adminUsersPage, testData, env }) => {
      await expect(page).toHaveURL(env.url(testData.routes.adminUsers));
      await expect(adminUsersPage.heading(testData.adminUsers.heading)).toBeVisible();
      await expect(adminUsersPage.usernameInput).toBeVisible();
      await expect(adminUsersPage.searchButton).toBeVisible();
    }
  );

  test(
    "Verify an administrator can be found by username",
    { tag: [TAGS.INTEGRATION] },
    async ({ adminUsersPage, testData }) => {
      await adminUsersPage.searchByUsername(testData.adminUsers.searchUsername);

      await expect(adminUsersPage.recordsCount).toBeVisible();
      await expect(adminUsersPage.resultRows).toHaveCount(1);
      await expect(adminUsersPage.resultRows.first()).toContainText(
        testData.adminUsers.searchUsername
      );
      await expect(adminUsersPage.resultRows.first()).toContainText("Admin");
      await expect(adminUsersPage.resultRows.first()).toContainText("Enabled");
    }
  );
});
