exports.LoginPage = class LoginPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Login" });
    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.forgotPasswordLink = page.getByText("Forgot your password?");
    this.alert = page.getByRole("alert");
    // The app renders field errors with a class-based element; no role or label exposes them.
    this.fieldErrors = page.locator(".oxd-input-field-error-message");
  }

  async navigate(url) {
    await this.page.goto(url);
  }

  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async submit() {
    await this.loginButton.click();
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.submit();
  }

  async openForgotPassword() {
    await this.forgotPasswordLink.click();
  }
};
