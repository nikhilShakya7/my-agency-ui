const fs = require("fs");
const path = require("path");

const prettierConfigPath = path.resolve(__dirname, ".prettierrc");
const { $schema, ...prettierConfig } = JSON.parse(fs.readFileSync(prettierConfigPath, "utf8"));

module.exports = {
  extends: ["react-app", "react-app/jest", "plugin:prettier/recommended"],
  rules: {
    "react/react-in-jsx-scope": "off",
    "no-console": ["warn", { allow: ["warn", "error"] }],
    "prettier/prettier": ["error", prettierConfig],
  },
};
