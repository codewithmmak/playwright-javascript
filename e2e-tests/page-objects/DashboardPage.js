exports.DashboardPage = class DashboardPage {
  constructor(page) {
    this.page = page;
    this.breadcrumb = page.locator(".oxd-topbar-header-breadcrumb");
    this.menuItems = page.locator(".oxd-main-menu-item");
  }

  async openModule(name) {
    await this.page.getByRole("link", { name, exact: true }).first().click();
  }
};
