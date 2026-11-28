const { BasePage } = require("./BasePage");
const { routes } = require("../data/orangehrm");

class DashboardPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    this.breadcrumb = page.locator(".oxd-topbar-header-breadcrumb");
    this.menuItems = page.locator(".oxd-main-menu-item");
  }

  async open() {
    await this.goto(routes.dashboard);
  }

  /** @param {string} name Main menu entry, for example "Admin". */
  async openModule(name) {
    await this.page.getByRole("link", { name, exact: true }).first().click();
  }
}

module.exports = { DashboardPage };
