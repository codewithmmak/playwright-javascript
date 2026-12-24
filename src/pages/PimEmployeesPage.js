const { BasePage } = require("./BasePage");
const { routes } = require("../data/orangehrm");

class PimEmployeesPage extends BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    super(page);
    // OrangeHRM's Employee Id field is not exposed with a reliable accessible label.
    this.employeeIdInput = page
      .locator(".oxd-input-group", { hasText: "Employee Id" })
      .locator("input");
    this.searchButton = page.getByRole("button", { name: "Search", exact: true });
    this.resultRows = page.locator(".oxd-table-body .oxd-table-row");
    this.noRecords = page.getByText("No Records Found", { exact: true }).first();
  }

  async open() {
    await this.goto(routes.pimEmployees);
  }

  /** @param {string} employeeId */
  async searchByEmployeeId(employeeId) {
    await this.employeeIdInput.fill(employeeId);
    await this.searchButton.click();
  }
}

module.exports = { PimEmployeesPage };
