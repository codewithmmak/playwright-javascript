// Opens one GitHub issue per failing scheduled workflow, or adds a comment to the open one.
// Usage: node scripts/report-scheduled-failure.js <workflow name> <run URL>
// Needs GH_TOKEN with issues: write. Uses the gh CLI that GitHub-hosted runners provide.
const { execFileSync } = require("child_process");

const LABEL = "scheduled-failure";

/**
 * @param {string[]} args
 * @returns {string}
 */
function gh(args) {
  return execFileSync("gh", args, { encoding: "utf8", env: process.env }).trim();
}

function main() {
  const [workflow, runUrl] = process.argv.slice(2);
  if (!workflow || !runUrl) {
    throw new Error("Usage: node scripts/report-scheduled-failure.js <workflow name> <run URL>");
  }

  const title = `Scheduled run failed: ${workflow}`;
  const open = JSON.parse(
    gh([
      "issue",
      "list",
      "--state",
      "open",
      "--label",
      LABEL,
      "--limit",
      "100",
      "--json",
      "number,title",
    ])
  );
  const existing = open.find((issue) => issue.title === title);

  if (existing) {
    gh(["issue", "comment", String(existing.number), "--body", `Failed again: ${runUrl}`]);
    console.log(`Commented on issue #${existing.number}.`);
    return;
  }

  gh([
    "label",
    "create",
    LABEL,
    "--color",
    "B60205",
    "--description",
    "Automatic report from a scheduled run",
    "--force",
  ]);
  const body = [
    `A scheduled run failed: ${runUrl}`,
    "",
    "Open the run, read the Summary table, and download the reports artifact.",
    "Close this issue once the failure is fixed. Later failures add comments to this issue.",
  ].join("\n");
  const url = gh(["issue", "create", "--title", title, "--body", body, "--label", LABEL]);
  console.log(`Opened ${url}`);
}

try {
  main();
} catch (error) {
  // Reporting must not hide the original failure, so report the problem and exit with an error code.
  console.error(`report-scheduled-failure: ${error.message}`);
  process.exitCode = 1;
}
