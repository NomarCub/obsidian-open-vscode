import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import obsidianmd from "eslint-plugin-obsidianmd";
import tseslint from "typescript-eslint";

export default defineConfig([
    { ignores: ["main.js"] },
    ...obsidianmd.configs.recommended,
    {
        files: ["**/*.{ts,mts,mjs}"],
        extends: [
            eslint.configs.recommended,
            tseslint.configs.strictTypeChecked,
            tseslint.configs.stylisticTypeChecked,
        ],
        languageOptions: {
            parserOptions: { projectService: true },
        },
        rules: {
            "@typescript-eslint/explicit-function-return-type": ["error", { allowExpressions: true }],
            "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
            "@typescript-eslint/no-non-null-assertion": "off",

            // TODO: re-enable rules, or move silencing to source files (https://github.com/NomarCub/obsidian-open-vscode/issues/34)
            // The id for the command has been stable for 5 years, I don't want to break it now.
            // Also, 'open-vscode' is not just the name of the plugin, it's the legitimate, simplest name for the action that the command does.
            "obsidianmd/commands/no-plugin-id-in-command-id": "off",
            // the current total 4 style lines here are better for maintainability than a separate CSS file
            "obsidianmd/no-static-styles-assignment": "off",
        },
    },
]);
