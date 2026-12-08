import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";

const declarationOrder = {
  meta: {
    type: "layout",
    schema: [],
    messages: {
      importAfterCode: "Place imports at the top of the module.",
      outOfOrder: "Declare module-level types first, then variables, then functions.",
    },
  },
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  create(context) {
    return {
      // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
      Program(program) {
        let latestGroup = 0;
        let seenModuleContent = false;
        for (const statement of program.body) {
          const declaration = statement.type === "ExportNamedDeclaration" || statement.type === "ExportDefaultDeclaration"
            ? statement.declaration
            : statement;
          if (declaration?.type === "ImportDeclaration" || declaration?.type === "TSImportEqualsDeclaration") {
            if (seenModuleContent) context.report({ node: statement, messageId: "importAfterCode" });
            continue;
          }
          if (statement.type === "ExpressionStatement" && statement.directive !== undefined) continue;

          seenModuleContent = true;
          if (!declaration) continue;

          const declarations = declaration.type === "VariableDeclaration" ? declaration.declarations : [declaration];
          for (const node of declarations) {
            let group;
            if (node.type === "TSTypeAliasDeclaration" || node.type === "TSInterfaceDeclaration") {
              group = 0;
            } else if (node.type === "VariableDeclarator") {
              const initializer = node.init?.type;
              group = initializer === "ArrowFunctionExpression" || initializer === "FunctionExpression" ? 2 : 1;
            } else if (node.type === "FunctionDeclaration") {
              group = 2;
            } else {
              continue;
            }

            if (group < latestGroup) context.report({ node, messageId: "outOfOrder" });
            latestGroup = Math.max(latestGroup, group);
          }
        }
      },
    };
  },
};

/** @type {import('eslint').Linter.Config[]} */
export default [
  {files: ["**/*.{js,mjs,cjs,ts,vue}"]},
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        page: "readonly",
        browser: "readonly",
        context: "readonly",
        jestPuppeteer: "readonly",
      },
    },
  },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs["flat/essential"],
  {files: ["**/*.vue"], languageOptions: {parserOptions: {parser: tseslint.parser}}},
  {
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',
      'no-case-declarations': 'warn',
      'vue/multi-word-component-names': 'off',
      'vue/attributes-order': [
        'error',
        {
          order: [
            'LIST_RENDERING',
            'CONDITIONALS',
            'DEFINITION',
            'RENDER_MODIFIERS',
            'GLOBAL',
            ['UNIQUE', 'SLOT'],
            'TWO_WAY_BINDING',
            'OTHER_DIRECTIVES',
            'OTHER_ATTR',
            'EVENTS',
            'CONTENT',
          ],
          alphabetical: false,
        },
      ],
    },
  },
  {
    files: ["**/__tests__/*.{js,jsx,ts,tsx}", "**/tests/unit/**/*.spec.{js,jsx,ts,tsx}"],
    languageOptions: { globals: globals.jest },
  },
  {
    files: ["assets/ts/modules/widgets.ts"],
    plugins: { local: { rules: { "declaration-order": declarationOrder } } },
    rules: { "local/declaration-order": "error" },
  },
];
