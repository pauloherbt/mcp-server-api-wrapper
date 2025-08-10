import { defineConfig, globalIgnores } from "eslint/config";
import babelParser from "@babel/eslint-parser";
import globals from "globals";
import js from "@eslint/js";

export default defineConfig([
  globalIgnores(["node_modules", "build", "src/config"]),
  {
    files: ["src/**.js", "tests/**/**.js"],
    languageOptions: {
      globals: {...globals.node, ...globals.jest},
      parser: babelParser,
    },
    extends: ["js/recommended"],
    plugins: { js },
    rules: {
      "no-console": "warn",
      quotes: ["error", "single"],
    },
  },
]);
