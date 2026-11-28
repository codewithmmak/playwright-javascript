/**
 * Shared helpers for all page objects. Page objects expose locators and actions only.
 * Assertions belong in test specs (see docs/writing-tests.md).
 */
class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to an application route. The base URL comes from the active environment.
   * @param {string} route
   */
  async goto(route) {
    await this.page.goto(route);
  }

  /**
   * @param {string} name
   * @returns {import('@playwright/test').Locator}
   */
  heading(name) {
    return this.page.getByRole("heading", { name });
  }
}

module.exports = { BasePage };
