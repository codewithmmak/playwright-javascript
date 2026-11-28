// @ts-check
const fs = require("fs");
const path = require("path");

// Load .env (git-ignored) so local runs can set TEST_ENV, BASE_URL, and credentials.
require("dotenv").config({ quiet: true });

const ENV_DIR = path.resolve(__dirname, "..", "..", "config", "environments");
const SUPPORTED_ENVIRONMENTS = ["dev", "qa", "staging", "production"];
const REQUIRED_KEYS = ["name", "baseUrl", "readOnly"];

/**
 * Resolve the target environment name from TEST_ENV. Defaults to "dev".
 * @param {string | undefined} [value]
 * @returns {string}
 */
function resolveEnvironmentName(value = process.env.TEST_ENV) {
  const name = (value || "dev").trim().toLowerCase();
  if (!SUPPORTED_ENVIRONMENTS.includes(name)) {
    throw new Error(
      `Unknown TEST_ENV "${value}". Use one of: ${SUPPORTED_ENVIRONMENTS.join(", ")}.`
    );
  }
  return name;
}

/**
 * Load and validate config/environments/<name>.json. BASE_URL, when set, overrides baseUrl.
 * @param {string} [name]
 * @returns {{ name: string, description: string, baseUrl: string, readOnly: boolean, url: (route: string) => string }}
 */
function loadEnvironment(name = resolveEnvironmentName()) {
  const file = path.join(ENV_DIR, `${name}.json`);
  if (!fs.existsSync(file)) {
    throw new Error(`Missing environment file: ${file}`);
  }

  /** @type {Record<string, unknown>} */
  const raw = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const key of REQUIRED_KEYS) {
    if (!(key in raw)) {
      throw new Error(`config/environments/${name}.json is missing required key "${key}".`);
    }
  }
  if (typeof raw.readOnly !== "boolean") {
    throw new Error(`config/environments/${name}.json: "readOnly" must be true or false.`);
  }

  const baseUrl = process.env.BASE_URL || String(raw.baseUrl);
  try {
    new URL(baseUrl);
  } catch {
    throw new Error(`Invalid base URL for "${name}": ${baseUrl}`);
  }

  return {
    name: String(raw.name),
    description: String(raw.description || ""),
    baseUrl,
    readOnly: raw.readOnly,
    /** Build an absolute URL from an application route such as "/web/index.php/auth/login". */
    url: (/** @type {string} */ route) => new URL(route, baseUrl).href,
  };
}

module.exports = {
  SUPPORTED_ENVIRONMENTS,
  resolveEnvironmentName,
  loadEnvironment,
};
