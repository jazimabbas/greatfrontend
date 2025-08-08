// eslint.config.js

import baseConfig from "./configs/base-config.mjs";
import prettierConfig from "./configs/prettier-config.mjs";
import reactConfig from "./configs/react-config.mjs";
import { compat } from "./configs/eslint-utils.mjs";

import tailwindConfig from "./configs/tailwindcss-config.mjs";

export default [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  ...baseConfig,
  ...prettierConfig,
  ...tailwindConfig,
  ...reactConfig,
].map((config) => ({
  ...config,
  files: config.files || ["**/*.{js,jsx,ts,tsx}"],
}));
