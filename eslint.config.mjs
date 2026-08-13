import next from "eslint-config-next";
import prettier from "eslint-config-prettier";

/**
 * Flat config.
 *
 * `eslint-config-next` v16 exports flat config arrays directly, so no
 * `FlatCompat` shim is used — the shim fails on this version because it tries to
 * JSON-serialise plugin objects, which are circular.
 *
 * In flat config a rule may only be configured in an object where its plugin is
 * registered. Rather than importing `typescript-eslint` (a transitive dependency
 * we do not declare), the TypeScript overrides below reuse the plugin
 * registration from Next's own config entry.
 */
const typescriptEntry = next.find((entry) => entry.plugins?.["@typescript-eslint"]);

const config = [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "coverage/**",
      "src/generated/**",
      "next-env.d.ts",
    ],
  },

  ...next,
  prettier,

  {
    rules: {
      // Typographic apostrophes and quotes are used deliberately in editorial copy.
      "react/no-unescaped-entities": "off",
      "react-hooks/exhaustive-deps": "warn",
      /**
       * react-hook-form is not React Compiler compatible, so the compiler skips
       * the components that use it. That is expected and not actionable short of
       * replacing the library, and the warning obscures real findings.
       */
      "react-hooks/incompatible-library": "off",
    },
  },

  ...(typescriptEntry
    ? [
        {
          files: typescriptEntry.files ?? ["**/*.ts", "**/*.tsx"],
          plugins: typescriptEntry.plugins,
          rules: {
            "@typescript-eslint/no-unused-vars": [
              "error",
              {
                argsIgnorePattern: "^_",
                varsIgnorePattern: "^_",
                caughtErrorsIgnorePattern: "^_",
              },
            ],
            "@typescript-eslint/no-explicit-any": "error",
          },
        },
        {
          files: ["**/*.test.ts", "**/*.test.tsx", "prisma/seed.ts"],
          plugins: typescriptEntry.plugins,
          rules: { "@typescript-eslint/no-explicit-any": "off" },
        },
      ]
    : []),
];

export default config;
