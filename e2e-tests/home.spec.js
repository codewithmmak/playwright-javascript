const { test, expect } = require("./fixtures/testFixtures");
const { HomePage } = require("./page-objects/HomePage");

test.describe("Home Tests", () => {
  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();
  });

  test("@smoke Verify Home page title", async ({ page, testData }) => {
    await expect(page).toHaveTitle(testData.home.title);
  });

  test("@smoke Verify Logo on Home page", async ({ page }) => {
    const homePage = new HomePage(page);
    await expect(homePage.logoLoc).toBeVisible();
  });

  test("@regression Verify top navigation on Home page", async ({ page, testData }) => {
    const homePage = new HomePage(page);
    await expect(homePage.topNavLinksLoc).toHaveText(testData.home.navLinks);
  });
});
