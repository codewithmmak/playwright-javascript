const { test, expect } = require("../../src/fixtures");
const { TAGS } = require("../../src/config/tags");

test.describe("PIM: employee information", () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.open();
    await dashboardPage.openModule("PIM");
  });

  test(
    "Verify PIM opens the Employee Information workspace",
    { tag: [TAGS.SMOKE, TAGS.PROD] },
    async ({ page, pimEmployeesPage, testData, env }) => {
      await expect(page).toHaveURL(env.url(testData.routes.pimEmployees));
      await expect(pimEmployeesPage.heading(testData.pim.heading)).toBeVisible();
      await expect(pimEmployeesPage.employeeIdInput).toBeVisible();
      await expect(pimEmployeesPage.searchButton).toBeVisible();
    }
  );

  test(
    "Verify searching for an unknown employee ID shows no records",
    { tag: [TAGS.INTEGRATION] },
    async ({ pimEmployeesPage, testData }) => {
      await pimEmployeesPage.searchByEmployeeId(testData.pim.unknownEmployeeId);

      await expect(pimEmployeesPage.noRecords).toBeVisible();
      await expect(pimEmployeesPage.resultRows).toHaveCount(0);
    }
  );
});
