const { test, expect } = require("../../src/fixtures");
const { TAGS } = require("../../src/config/tags");

// Public login-page checks deliberately start without a saved session.
test.describe("Authentication: login page", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test(
    "Verify the login page loads with the expected title and form",
    { tag: [TAGS.SMOKE, TAGS.PROD] },
    async ({ page, loginPage, testData }) => {
      await expect(page).toHaveTitle(testData.login.title);
      await expect(loginPage.heading(testData.login.heading)).toBeVisible();
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.loginButton).toBeVisible();
    }
  );

  test(
    "Verify the password field masks entered characters",
    { tag: [TAGS.SMOKE, TAGS.PROD] },
    async ({ loginPage }) => {
      await loginPage.enterPassword("sample-secret");

      await expect(loginPage.passwordInput).toHaveAttribute("type", "password");
      await expect(loginPage.passwordInput).toHaveValue("sample-secret");
    }
  );

  test(
    "Verify submitting an empty form displays required-field validation",
    { tag: [TAGS.SMOKE, TAGS.PROD] },
    async ({ page, loginPage, testData, env }) => {
      await loginPage.submit();

      await expect(loginPage.fieldErrors).toHaveCount(2);
      await expect(loginPage.fieldErrors).toHaveText([
        testData.login.messages.required,
        testData.login.messages.required,
      ]);
      await expect(page).toHaveURL(env.url(testData.routes.login));
    }
  );

  test(
    "Verify the forgot-password link opens the password reset page",
    { tag: [TAGS.INTEGRATION, TAGS.PROD] },
    async ({ page, loginPage, testData, env }) => {
      await loginPage.openForgotPassword();

      await expect(page).toHaveURL(env.url(testData.routes.passwordReset));
      await expect(loginPage.heading(testData.passwordReset.heading)).toBeVisible();
    }
  );
});
