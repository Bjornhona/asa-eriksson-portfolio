import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",

    // Generated build output anywhere in the tree, not just at the root.
    // `.next/**` is anchored to this config's directory, so a build inside a
    // nested working copy (e.g. .claude/worktrees/<name>/.next) was being
    // linted: ~3,900 warnings and ~370 errors from compiled bundles that
    // drowned out real findings in src/ and packages/.
    "**/.next/**",
    "**/out/**",

    // Tooling and local scratch directories. These hold generated or
    // third-party files, never first-party source.
    ".claude/**",
    ".cursor/**",
    ".vercel/**",
    "coverage/**",

    // NOTE: src/** and packages/** are deliberately never ignored — the point
    // is to stop linting build artefacts, not to hide source-code problems.
  ]),
]);

export default eslintConfig;
