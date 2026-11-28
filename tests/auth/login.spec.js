const { AxeBuilder } = require("@axe-core/playwright");
const { test, expect } = require("../../src/fixtures");
const { TAGS } = require("../../src/config/tags");
const { knownLoginViolations } = require("../../src/data/a11y");

// Runs in the `public` project: no saved session, so every test starts logged out.
test.describe("Login page", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  // Read-only: scanning the page changes nothing, so this is allowed in production.
  test(
    "Verify login page has no new accessibility violations",
    { tag: [TAGS.INTEGRATION, TAGS.PROD] },
    async ({ page, loginPage }) => {
      // Scan only after the page has rendered. Scanning during load misses violations in late-rendered content,
      // so wait for the form and the footer, which render last, rather than for network silence.
      await expect(loginPage.loginButton).toBeVisible();
      await expect(page.getByText(/OrangeHRM OS/)).toBeVisible();
      const results = await new AxeBuilder({ page }).analyze();
      const unexpected = results.violations
        .filter((violation) => !knownLoginViolations.includes(violation.id))
        .map((violation) => `${violation.id} (${violation.impact}): ${violation.help}`);

      expect(unexpected, "accessibility violations not in the known baseline").toEqual([]);
    }
  );

  // Failed logins can lock accounts, so this runs only outside production. The input is deliberately hostile
  // to confirm the app treats it as plain text and rejects it.
  test(
    "Verify login with special characters in the username is rejected",
    { tag: [TAGS.INTEGRATION] },
    async ({ page, loginPage, testData, env }) => {
      await loginPage.login("' OR '1'='1' --", "not-a-password");

      await expect(
        loginPage.alert.filter({ hasText: testData.login.messages.invalid })
      ).toBeVisible();
      await expect(page).toHaveURL(env.url(testData.routes.login));
    }
  );

  test(
    "Verify page identity, heading, and logo",
    { tag: [TAGS.SMOKE, TAGS.PROD] },
    async ({ page, loginPage, testData }) => {
      await expect(page).toHaveTitle(testData.login.title);
      await expect(loginPage.heading(testData.login.heading)).toBeVisible();
      for (const alt of testData.login.logoAlts) {
        await expect(page.getByRole("img", { name: alt }).first()).toBeVisible();
      }
    }
  );

  test(
    "Verify username and password fields are editable and password is masked",
    { tag: [TAGS.SMOKE, TAGS.PROD] },
    async ({ loginPage }) => {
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
    }
  );

  test(
    "Verify empty submission shows required-field messages and stays on login",
    { tag: [TAGS.INTEGRATION, TAGS.PROD] },
    async ({ page, loginPage, testData, env }) => {
      const required = loginPage.fieldErrors.filter({ hasText: testData.login.messages.required });

      await test.step("both empty fields show Required", async () => {
        await loginPage.submit();
        await expect(required).toHaveCount(2);
        await expect(page).toHaveURL(env.url(testData.routes.login));
      });

      await test.step("only the empty field shows Required", async () => {
        await loginPage.enterUsername("sample.user");
        await loginPage.enterPassword("");
        await loginPage.submit();
        await expect(required).toHaveCount(1);
      });
    }
  );

  // Failed logins can lock accounts, so this test is not allowed in production.
  test(
    "Verify invalid credentials show an alert and do not log in",
    { tag: [TAGS.INTEGRATION] },
    async ({ page, loginPage, testData, env }) => {
      await loginPage.login(
        testData.login.invalidCredentials.username,
        testData.login.invalidCredentials.password
      );

      await expect(
        loginPage.alert.filter({ hasText: testData.login.messages.invalid })
      ).toBeVisible();
      await expect(page).toHaveURL(env.url(testData.routes.login));
    }
  );

  test(
    "Verify Forgot your password link opens the reset page",
    { tag: [TAGS.INTEGRATION, TAGS.PROD] },
    async ({ page, loginPage, testData, env }) => {
      await loginPage.openForgotPassword();

      await expect(page).toHaveURL(env.url(testData.routes.passwordReset));
      await expect(loginPage.heading(testData.passwordReset.heading)).toBeVisible();

      await test.step("navigating back shows the login form again", async () => {
        await page.goBack();
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.fieldErrors).toHaveCount(0);
      });
    }
  );
});
