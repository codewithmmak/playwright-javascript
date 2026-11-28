const { test, expect } = require("../../src/fixtures");
const { TAGS } = require("../../src/config/tags");

// Reads user records, so these tests are not allowed in production.
test.describe("Admin: system users", () => {
  test(
    "Verify signed-in user can open Admin and find a system user",
    { tag: [TAGS.INTEGRATION] },
    async ({ page, dashboardPage, adminUsersPage, testData, env }) => {
      await dashboardPage.open();
      await dashboardPage.openModule("Admin");

      await expect(page).toHaveURL(env.url(testData.routes.adminUsers));
      await expect(adminUsersPage.heading(testData.adminUsers.heading)).toBeVisible();

      await adminUsersPage.searchByUsername(testData.adminUsers.searchUsername);

      await expect(adminUsersPage.recordsCount).toBeVisible();
      await expect(adminUsersPage.resultRows.first()).toContainText(
        testData.adminUsers.searchUsername
      );
    }
  );

  test(
    "Verify searching for an unknown username shows no records",
    { tag: [TAGS.INTEGRATION] },
    async ({ dashboardPage, adminUsersPage, testData }) => {
      await dashboardPage.open();
      await dashboardPage.openModule("Admin");
      await adminUsersPage.searchByUsername(testData.adminUsers.unknownUsername);

      await expect(adminUsersPage.noRecords).toBeVisible();
      await expect(adminUsersPage.resultRows).toHaveCount(0);
    }
  );
});
