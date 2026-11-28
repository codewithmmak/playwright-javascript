// Test tags. Apply with the `tag` option, for example:
//   test("Verify ...", { tag: [TAGS.SMOKE, TAGS.PROD] }, async ({ page }) => { ... });
// See docs/tagging.md for the rules behind each tag.
const TAGS = Object.freeze({
  /** Fast checks of core pages. Runs on every pull request. */
  SMOKE: "@smoke",
  /** Multi-step flows across pages. Runs nightly on QA and staging. */
  INTEGRATION: "@integration",
  /** Read-only checks that are safe to run against production. */
  PROD: "@prod",
});

module.exports = { TAGS };
