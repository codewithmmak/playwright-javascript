// Writes a short Markdown summary of the JUnit results to the GitHub step summary.
// Usage: node scripts/ci-summary.js <suite label> [artifact name]
// Reads TEST_ENV and GITHUB_STEP_SUMMARY from the environment. Outside GitHub, it prints to the console.
// It always exits 0, so a summary problem never fails a run.
const fs = require("fs");
const path = require("path");

const JUNIT_FILE = path.resolve(__dirname, "..", "reports", "junit", "results.xml");
const JSON_FILE = path.resolve(__dirname, "..", "reports", "json", "results.json");

/**
 * Count tests that failed and then passed on retry. JUnit does not report these, so read the JSON report.
 * @returns {number}
 */
function readFlaky() {
  if (!fs.existsSync(JSON_FILE)) return 0;
  const report = JSON.parse(fs.readFileSync(JSON_FILE, "utf8"));
  return report && report.stats && Number.isFinite(report.stats.flaky) ? report.stats.flaky : 0;
}

/**
 * Read a numeric attribute from the root <testsuites> element.
 * @param {string} xml
 * @returns {Record<string, number>}
 */
function readTotals(xml) {
  const root = xml.match(/<testsuites\b([^>]*)>/);
  const attrs = root ? root[1] : "";
  /** @param {string} name */
  const numeric = (name) => {
    const match = attrs.match(new RegExp(`\\b${name}="(\\d+)"`));
    return match ? Number(match[1]) : 0;
  };
  return {
    tests: numeric("tests"),
    failures: numeric("failures"),
    errors: numeric("errors"),
    skipped: numeric("skipped"),
  };
}

/**
 * @param {string} label
 * @param {string | undefined} artifact
 * @returns {string}
 */
function buildSummary(label, artifact) {
  const env = process.env.TEST_ENV || "dev";
  if (!fs.existsSync(JUNIT_FILE)) {
    return `### ${label} on \`${env}\`\n\nNo JUnit results were written, so there is no test summary.`;
  }

  const totals = readTotals(fs.readFileSync(JUNIT_FILE, "utf8"));
  const failed = totals.failures + totals.errors;
  const status = failed === 0 ? "passed" : "failed";
  const lines = [
    `### ${label} on \`${env}\`: ${status}`,
    "",
    "| Environment | Tests | Passed | Failed | Flaky | Skipped |",
    "| --- | ---: | ---: | ---: | ---: | ---: |",
    `| ${env} | ${totals.tests} | ${totals.tests - failed - totals.skipped} | ${failed} | ${readFlaky()} | ${totals.skipped} |`,
  ];
  if (artifact) {
    lines.push("", `Full report: download the \`${artifact}\` artifact from this run.`);
  }
  return lines.join("\n");
}

try {
  const label = process.argv[2] || "Tests";
  const artifact = process.argv[3];
  const output = buildSummary(label, artifact);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${output}\n`);
  } else {
    console.log(output);
  }
} catch (error) {
  console.warn(`ci-summary skipped: ${error.message}`);
}
process.exitCode = 0;
