// Application knowledge for the OrangeHRM demo. Environment-specific values (base URL, read-only
// flag) live in config/environments/*.json. Credentials never live here: they come from E2E_USERNAME
// and E2E_PASSWORD. See docs/test-data.md.

const routes = Object.freeze({
  login: "/web/index.php/auth/login",
  passwordReset: "/web/index.php/auth/requestPasswordResetCode",
  dashboard: "/web/index.php/dashboard/index",
  adminUsers: "/web/index.php/admin/viewSystemUsers",
  pimEmployees: "/web/index.php/pim/viewEmployeeList",
});

const login = Object.freeze({
  title: "OrangeHRM",
  heading: "Login",
  logoAlts: ["orangehrm-logo", "company-branding"],
  invalidCredentials: { username: "NotAUser", password: "wrongpass" },
  messages: { required: "Required", invalid: "Invalid credentials" },
});

const passwordReset = Object.freeze({
  heading: "Reset Password",
});

const dashboard = Object.freeze({
  title: "OrangeHRM",
  breadcrumb: "Dashboard",
  menuItems: [
    "Admin",
    "PIM",
    "Leave",
    "Time",
    "Recruitment",
    "My Info",
    "Performance",
    "Dashboard",
    "Directory",
    "Maintenance",
    "Claim",
    "Buzz",
  ],
});

const adminUsers = Object.freeze({
  heading: "System Users",
  searchUsername: "Admin",
  // A value that will not match any system user.
  unknownUsername: "zz-no-such-user-9371",
});

const pim = Object.freeze({
  heading: "Employee Information",
  // Numeric and deliberately outside the normal demo employee ID range.
  unknownEmployeeId: "999999999",
});

module.exports = Object.freeze({
  routes,
  login,
  passwordReset,
  dashboard,
  adminUsers,
  pim,
});
