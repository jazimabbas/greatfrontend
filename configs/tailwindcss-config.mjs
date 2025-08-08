import readableTailwindPlugin from "eslint-plugin-readable-tailwind";

import { compat } from "./eslint-utils.mjs";

export default [
  ...compat.extends("plugin:readable-tailwind/warning"),
  {
    plugins: {
      "readable-tailwind": readableTailwindPlugin,
    },
    rules: {
      "readable-tailwind/multiline": ["warn", { printWidth: 120, group: "newLine" }],
    },
  },
];
