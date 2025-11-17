const path = require("path");
const createJestConfig = require("react-scripts/scripts/utils/createJestConfig");

const customConfig = {
  rootDir: path.resolve(__dirname),
  testMatch: ["<rootDir>/src/**/*.(spec|test).(ts|tsx)"],
  setupFilesAfterEnv: ["<rootDir>/src/setup-tests.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
};

module.exports = createJestConfig(
  (relativePath) => path.resolve(__dirname, relativePath),
  __dirname,
  false,
  customConfig
);
