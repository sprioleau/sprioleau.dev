import sanity from "@sanity/eslint-config-studio";
import next from "eslint-config-next";
import unusedImports from "eslint-plugin-unused-imports";

export default [
  ...next,
  ...sanity.map((config) => ({
    ...config,
    ...(config.plugins
      ? {
          plugins: Object.fromEntries(
            Object.entries(config.plugins).filter(([name]) => !["react", "react-hooks", "jsx-a11y"].includes(name))
          ),
        }
      : {}),
  })),
  {
    ignores: [".next/**", "out/**", "build/**", ".sanity/**", "next-env.d.ts"],
  },
  {
    plugins: { "unused-imports": unusedImports },
    rules: {
      "@next/next/no-html-link-for-pages": "off",
      "import/no-anonymous-default-export": "off",
      "react/react-in-jsx-scope": "off",
      "no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        { vars: "all", varsIgnorePattern: "^_", args: "after-used", argsIgnorePattern: "^_" },
      ],
    },
  },
];
