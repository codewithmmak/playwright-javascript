# Test Plan: OrangeHRM Login Page

**Page under test:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
**Page title:** OrangeHRM
**Starting state (all scenarios):** Fresh browser session. Cookies cleared. Not logged in.
**Method:** Read-only exploration of the page, then scenario design. Locators are suggestions to verify during implementation.
**Credentials:** Not used in these scenarios. The demo account is supplied at run time through environment variables and is never stored in the repository.

---

## Scenario 1: Page identity and branding

**Area:** Page title, heading, and logo
**Tags:** `@smoke`

**Steps**

1. Navigate to the login page.
2. Read the browser tab title.
3. Read the main heading.
4. Confirm the logo images are visible.

**Expected outcomes**

- Tab title is `OrangeHRM`.
- The heading reads `Login`.
- The logo images are visible and carry alt text (`orangehrm-logo` and `company-branding`).

**Negative and edge checks**

- None needed for branding. The area is static content.

**Success criteria:** Title, heading, and logo all match.
**Failure conditions:** Title or heading differs, or a logo is missing.

---

## Scenario 2: Form fields and input behavior

**Area:** Username and password inputs
**Tags:** `@smoke`

**Steps**

1. Navigate to the login page.
2. Locate the username field by its placeholder `Username`.
3. Locate the password field by its placeholder `Password`.
4. Type text into the password field.

**Expected outcomes**

- Both fields are visible and editable.
- The password field has `type="password"`, so typed text is masked.

**Negative and edge checks**

- Type into the password field and confirm the displayed value is masked, not plain text.
- Confirm the username field accepts text without masking.

**Success criteria:** Both fields are present, editable, and the password is masked.
**Failure conditions:** A field is missing or disabled, or the password is shown in plain text.

---

## Scenario 3: Required-field validation

**Area:** Form validation on empty submission
**Tags:** `@regression`

**Steps**

1. Navigate to the login page.
2. Leave both fields empty.
3. Click the `Login` button.

**Expected outcomes**

- Two validation messages appear, each reading `Required`, one under each field.
- The page stays on `/web/index.php/auth/login`.

**Negative and edge checks**

- Fill only the username, submit, and confirm only the password field shows `Required`.
- Fill only the password, submit, and confirm only the username field shows `Required`.

**Success criteria:** Validation appears for each empty field and no navigation occurs.
**Failure conditions:** No validation shown, or the page navigates away.

---

## Scenario 4: Invalid credentials

**Area:** Authentication error feedback
**Tags:** `@regression @critical`

**Steps**

1. Navigate to the login page.
2. Enter a username that does not exist (for example, `NotAUser`).
3. Enter an incorrect password (for example, `wrongpass`).
4. Click the `Login` button.

**Expected outcomes**

- An alert reads `Invalid credentials`.
- The page stays on `/web/index.php/auth/login`. The user is not logged in.

**Negative and edge checks**

- Submit with a valid-looking username and an empty password. Expected result is the `Required` message, not the invalid-credentials alert.

**Success criteria:** The `Invalid credentials` alert appears, and the URL does not change.
**Failure conditions:** No alert, a different message, or navigation past the login page.

---

## Scenario 5: Forgot password navigation

**Area:** "Forgot your password?" link
**Tags:** `@regression`

**Steps**

1. Navigate to the login page.
2. Click the `Forgot your password?` link.
3. Wait for the reset page to load.

**Expected outcomes**

- The URL changes to `/web/index.php/auth/requestPasswordResetCode`.
- The page heading reads `Reset Password`.

**Negative and edge checks**

- Navigate back to the login page and confirm the login form is shown again, with no leftover error messages.

**Success criteria:** The reset page loads with the expected URL and heading.
**Failure conditions:** The link does nothing, or a different page loads.

---

## Coverage summary

| #   | Page area                  | Tags                    |
| --- | -------------------------- | ----------------------- |
| 1   | Page identity and branding | `@smoke`                |
| 2   | Form fields and masking    | `@smoke`                |
| 3   | Required-field validation  | `@regression`           |
| 4   | Invalid credentials        | `@regression @critical` |
| 5   | Forgot password navigation | `@regression`           |

All five scenarios cover different parts of the page and do not overlap.

**Out of scope for this plan:** a successful login and the dashboard. That is a separate flow that starts on this page and needs the demo credentials supplied through environment variables.
