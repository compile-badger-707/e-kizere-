import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
});

const eslintConfig = [
  // Global ignores must be a standalone object in ESLint flat config.
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/out/**",
      "**/build/**",
      "**/next-env.d.ts",
      "**/coverage/**",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Apostrophes in ordinary JSX prose are valid and do not need HTML entities.
      "react/no-unescaped-entities": "off",
      // Keep legacy explicit-any usage visible without blocking the lint run.
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
];

export default eslintConfig;
