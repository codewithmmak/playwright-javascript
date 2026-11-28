const { BasePage } = require("./BasePage");
const { routes } = require("../data/orangehrm");

class AdminUsersPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    // The app does not label these fields with accessible names the page object can rely on,
    // so the username input is located through its form group label.
    this.usernameInput = page.locator(".oxd-input-group", { hasText: "Username" }).locator("input");
    this.searchButton = page.getByRole("button", { name: "Search", exact: true });
    this.resultRows = page.locator(".oxd-table-body .oxd-table-row");
    // Singular at one result ("(1) Record Found"), plural otherwise.
    this.recordsCount = page.getByText(/\(\d+\) Records? Found/).first();
    // The text is rendered in more than one element; the first match is the visible message.
    this.noRecords = page.getByText("No Records Found", { exact: true }).first();
  }

  async open() {
    await this.goto(routes.adminUsers);
  }

  /** @param {string} username */
  async searchByUsername(username) {
    await this.usernameInput.fill(username);
    await this.searchButton.click();
  }
}

module.exports = { AdminUsersPage };
