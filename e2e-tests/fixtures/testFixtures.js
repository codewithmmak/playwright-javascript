const base = require("@playwright/test");
const { loadTestData } = require("../utils/testDataLoader");

const test = base.test.extend({
  // Playwright requires fixture arg 1 to be object-destructured.
  // eslint-disable-next-line no-empty-pattern
  testData: async ({}, use) => {
    const data = loadTestData();
    await use(data);
  },
  // Demo credentials come from the environment (see .env.example), never from files in the repo.
  // eslint-disable-next-line no-empty-pattern
  credentials: async ({}, use) => {
    const username = process.env.ORANGEHRM_USERNAME;
    const password = process.env.ORANGEHRM_PASSWORD;
    if (!username || !password) {
      throw new Error("Set ORANGEHRM_USERNAME and ORANGEHRM_PASSWORD (see .env.example).");
    }
    await use({ username, password });
  },
});

module.exports = {
  test,
  expect: base.expect,
};
