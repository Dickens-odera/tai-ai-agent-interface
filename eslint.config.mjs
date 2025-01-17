import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import { rules } from "@typescript-eslint/eslint-plugin";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.config({
    extends: ['next','next/core-web-vitals", "next/typescript"', 'prettier'],
    rules:{
      "@typescript-eslint/no-unused-vars": "error"
    }
  })
];

export default eslintConfig;
