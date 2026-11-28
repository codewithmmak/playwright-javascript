// Opens the Monocart report in the default browser. Works on Windows, macOS, and Linux.
const { execFile } = require("child_process");
const path = require("path");
const fs = require("fs");

const report = path.resolve(__dirname, "..", "reports", "monocart", "index.html");
if (!fs.existsSync(report)) {
  console.error(`No Monocart report found at ${report}. Run "bun run test" first.`);
  process.exit(1);
}

const opener = { win32: ["cmd", ["/c", "start", "", report]], darwin: ["open", [report]] }[
  process.platform
] || ["xdg-open", [report]];

execFile(opener[0], opener[1], (error) => {
  if (error) {
    console.error(`Could not open the browser. Open this file manually: ${report}`);
    process.exit(1);
  }
});
