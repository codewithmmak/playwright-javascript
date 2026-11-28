// Accessibility rules that already fail on the OrangeHRM login page. The login accessibility test fails only on a
// violation whose rule is NOT listed here, so a regression is caught while the existing debt stays visible.
// Remove an entry as soon as its violation is fixed in the application.
// Last reviewed: 2026-11-29 (axe-core via @axe-core/playwright).
const knownLoginViolations = Object.freeze([
  "color-contrast", // 3 elements below the contrast threshold
  "html-has-lang", // <html> has no lang attribute
  "landmark-one-main", // no <main> landmark
  "link-name", // 4 links without discernible text
  "page-has-heading-one", // no level-one heading
  "region", // content outside landmarks
]);

module.exports = { knownLoginViolations };
