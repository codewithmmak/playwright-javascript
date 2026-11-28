const { test, expect } = require("./fixtures/testFixtures");
const { LoginPage } = require("./page-objects/LoginPage");
const loginData = require("../test-data/orangehrm-login.json");

// Tests target the OrangeHRM demo login page. They use the absolute URL from
// test-data/orangehrm-login.json, so they do not depend on BASE_URL.
test.describe("OrangeHRM Login Page", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate(loginData.login.url);
  });

  test("@smoke Verify page identity, heading, and logo", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await expect(page).toHaveTitle(loginData.login.title);
    await expect(loginPage.heading).toBeVisible();
    for (const alt of loginData.login.logoAlts) {
      await expect(page.getByRole("img", { name: alt }).first()).toBeVisible();
    }
  });

  test("@smoke Verify username and password fields are editable and password is masked", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();

    await test.step("username accepts text", async () => {
      await loginPage.enterUsername("sample.user");
      await expect(loginPage.usernameInput).toHaveValue("sample.user");
    });

    await test.step("password is masked", async () => {
      await expect(loginPage.passwordInput).toHaveAttribute("type", "password");
      await loginPage.enterPassword("sample-secret");
      await expect(loginPage.passwordInput).toHaveValue("sample-secret");
    });
  });

  test("@regression Verify empty submission shows required-field messages and stays on login", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await test.step("both empty fields show Required", async () => {
      await loginPage.submit();
      await expect(
        loginPage.fieldErrors.filter({ hasText: loginData.messages.required })
      ).toHaveCount(2);
      await expect(page).toHaveURL(loginData.login.url);
    });

    await test.step("only the empty field shows Required", async () => {
      await loginPage.enterUsername("sample.user");
      await loginPage.passwordInput.fill("");
      await loginPage.submit();
      await expect(
        loginPage.fieldErrors.filter({ hasText: loginData.messages.required })
      ).toHaveCount(1);
    });
  });

  test("@regression @critical Verify invalid credentials show an alert and do not log in", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.enterUsername(loginData.invalidCredentials.username);
    await loginPage.enterPassword(loginData.invalidCredentials.password);
    await loginPage.submit();

    await expect(loginPage.alert.filter({ hasText: loginData.messages.invalid })).toBeVisible();
    await expect(page).toHaveURL(loginData.login.url);
  });

  test("@regression Verify Forgot your password link opens the reset page", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openForgotPassword();

    await expect(page).toHaveURL(new RegExp(`${loginData.passwordReset.urlPath}$`));
    await expect(
      page.getByRole("heading", { name: loginData.passwordReset.heading })
    ).toBeVisible();

    await test.step("navigating back shows the login form again", async () => {
      await page.goBack();
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.fieldErrors).toHaveCount(0);
    });
  });
});
