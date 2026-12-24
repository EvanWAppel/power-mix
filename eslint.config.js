import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["node_modules/", "tests/fixtures/"] },
  js.configs.recommended,
  {
    files: ["site/**/*.js"],
    languageOptions: { globals: globals.browser },
    // localStorage can throw (private mode, blocked storage); the page carries on without it.
    rules: { "no-empty": ["error", { allowEmptyCatch: true }] },
  },
  {
    files: ["tests/**/*.js", "scripts/**/*.js", "*.config.js"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
];
