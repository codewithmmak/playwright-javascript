// Validates .sauce/config.yml before a Sauce Labs run. It checks the fields saucectl needs and that the
// files the config points at exist. It does not contact Sauce Labs.
// Usage: bun run sauce:check
const fs = require("fs");
const path = require("path");
const { parse } = require("yaml");

const ROOT = path.resolve(__dirname, "..");
const CONFIG = path.join(ROOT, ".sauce", "config.yml");

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** @returns {string[]} problems found; empty when the config is valid */
function validate() {
  const problems = [];
  if (!fs.existsSync(CONFIG)) {
    return [`Missing ${path.relative(ROOT, CONFIG)}.`];
  }

  const config = parse(fs.readFileSync(CONFIG, "utf8"));
  if (!isObject(config)) return ["The config is not a YAML mapping."];

  if (config.apiVersion !== "v1alpha") problems.push('apiVersion must be "v1alpha".');
  if (config.kind !== "playwright") problems.push('kind must be "playwright".');
  if (typeof config.rootDir !== "string") problems.push("rootDir is required.");

  const pw = isObject(config.playwright) ? config.playwright : {};
  if (typeof pw.version !== "string") problems.push("playwright.version is required.");
  if (typeof pw.configFile === "string" && !fs.existsSync(path.join(ROOT, pw.configFile))) {
    problems.push(`playwright.configFile does not exist: ${pw.configFile}`);
  }
  if (
    typeof pw.version === "string" &&
    pw.version.endsWith("package.json") &&
    !fs.existsSync(path.join(ROOT, pw.version))
  ) {
    problems.push(`playwright.version points at a missing file: ${pw.version}`);
  }

  if (!Array.isArray(config.suites) || config.suites.length === 0) {
    problems.push("suites must list at least one suite.");
  } else {
    for (const suite of config.suites) {
      const name = isObject(suite) && suite.name ? String(suite.name) : "(unnamed)";
      if (!isObject(suite) || typeof suite.name !== "string")
        problems.push(`Suite ${name}: name is required.`);
      const matches = isObject(suite) && Array.isArray(suite.testMatch) ? suite.testMatch : [];
      if (matches.length === 0) problems.push(`Suite ${name}: testMatch is required.`);
      for (const match of matches) {
        // Literal paths must exist. Globs and regular expressions are not checked here.
        const isPattern = typeof match === "string" && /[*?[\]{}()|^$+\\]/.test(match);
        if (typeof match === "string" && !isPattern && !fs.existsSync(path.join(ROOT, match))) {
          problems.push(`Suite ${name}: test file not found: ${match}`);
        }
      }
    }
  }
  return problems;
}

const problems = validate();
if (problems.length > 0) {
  console.error("Sauce config is invalid:");
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log("Sauce config is valid.");
