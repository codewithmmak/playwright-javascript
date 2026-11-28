const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "..", "..");

/** Saved browser session written by the `setup` project and read by the `authenticated` project. */
const STORAGE_STATE = path.join(ROOT_DIR, "playwright", ".auth", "user.json");

module.exports = { ROOT_DIR, STORAGE_STATE };
