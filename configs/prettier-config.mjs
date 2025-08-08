import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

import { compat } from "./eslint-utils.mjs";

export default [
  ...compat.extends("plugin:prettier/recommended"),
  prettierConfig,
  {
    files: ["src/**/*.ts", "src/**/*.tsx"],
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": ["warn", { printWidth: 100 }],
    },
  },
];
