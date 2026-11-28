const js = require("@eslint/js");
const prettier = require("eslint-config-prettier");
const noOnlyTests = require("eslint-plugin-no-only-tests");
const playwright = require("eslint-plugin-playwright");

module.exports = [
  {
    ignores: ["node_modules/", "reports/", "playwright/", ".husky/", "dist/", "build/"],
  },
  js.configs.recommended,
  prettier,
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs",
      globals: {
        console: "readonly",
        process: "readonly",
        Buffer: "readonly",
        __dirname: "readonly",
        __filename: "readonly",
        global: "readonly",
        URL: "readonly",
        require: "readonly",
        module: "writable",
        exports: "writable",
      },
    },
    rules: {
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "no-var": "error",
      "prefer-const": "error",
      "prefer-arrow-callback": "warn",
      eqeqeq: ["error", "always"],
      "no-empty-function": "warn",
      "no-duplicate-imports": "error",
    },
  },
  {
    files: [
      "**/*.config.js",
      "**/playwright.config.js",
      "**/saucelabs.config.js",
      "scripts/**/*.js",
    ],
    rules: {
      "no-unused-vars": "off",
      "no-console": "off",
    },
  },
  {
    files: ["**/*reporter*.js"],
    rules: {
      "no-console": "off",
    },
  },
  {
    // Test code uses the Playwright globals and rules.
    files: ["tests/**/*.js", "**/*.spec.js", "**/*.setup.js"],
    plugins: {
      "no-only-tests": noOnlyTests,
      playwright,
    },
    rules: {
      ...playwright.configs["flat/recommended"].rules,
      "no-unused-expressions": "off",
      "no-only-tests/no-only-tests": "error",
    },
  },
];
