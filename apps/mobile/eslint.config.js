const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  ...expoConfig,
  {
    rules: {
      "import/no-unresolved": "off"
    }
  },
  {
    ignores: ["dist/*", "coverage/*", ".expo/*"]
  }
]);
