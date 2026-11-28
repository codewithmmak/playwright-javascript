const { test, expect } = require("./fixtures/testFixtures");
const { SearchPage } = require("./page-objects/SearchPage");
const { HomePage } = require("./page-objects/HomePage");

test.describe("Search Tests", () => {
  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.pageTitle();
  });

  test("@regression Verify user is able to select product from navigation list", async ({
    page,
    testData,
  }) => {
    const searchPage = new SearchPage(page, testData.catalog);
    await searchPage.navigatetoProductDetailPage();

    await expect(page).toHaveURL(new RegExp(`${testData.catalog.productPath}$`));
    await expect(searchPage.pageHeaderLoc).toHaveText(testData.catalog.productName);
  });
});
