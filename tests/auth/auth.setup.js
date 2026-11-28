const { test, expect } = require("../../src/fixtures");
const { TAGS } = require("../../src/config/tags");
const { STORAGE_STATE } = require("../../src/config/paths");
const { routes } = require("../../src/data/orangehrm");

// Prerequisite for the `authenticated` project. Tagged with every tag so that --grep filters
// never skip it; the session it saves is needed by whichever tests run.
test(
  "Authenticate the demo user and save the session",
  { tag: [TAGS.SMOKE, TAGS.INTEGRATION, TAGS.PROD] },
  async ({ page, loginPage, credentials, env }) => {
    await loginPage.open();
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(env.url(routes.dashboard));

    await page.context().storageState({ path: STORAGE_STATE });
  }
);
