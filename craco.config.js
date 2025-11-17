const path = require("path");

module.exports = {
  webpack: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  jest: {
    configure: (jestConfig) => {
      jestConfig.setupFilesAfterEnv = ["<rootDir>/src/setup-tests.ts"];
      jestConfig.moduleNameMapper = {
        ...(jestConfig.moduleNameMapper ?? {}),
        "^@/(.*)$": "<rootDir>/src/$1",
      };
      return jestConfig;
    },
  },
};

