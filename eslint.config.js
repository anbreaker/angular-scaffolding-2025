// @ts-check
import angular from '@angular-eslint/eslint-plugin';
import angularParser from '@angular-eslint/template-parser';
import angularTemplate from '@angular-eslint/eslint-plugin-template';
import jsonc from 'eslint-plugin-jsonc';
import jsoncParser from 'jsonc-eslint-parser';
import playwrightPlugin from 'eslint-plugin-playwright';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';

export default [
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: ['tsconfig.json'],
        sourceType: 'module',
        ecmaVersion: 2020,
      },
    },
    plugins: {
      '@angular-eslint': angular,
      '@typescript-eslint': tseslint,
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            // Third-party packages.
            ['^@?\\w', '^@angular/'],
            // Internal packages.
            ['^@(assets|components|core|environments|pages|shared|style)(/.*|$)'],
            // Relative imports.
            ['^\.'],
          ],
        },
      ],
      'simple-import-sort/exports': 'error',
      '@typescript-eslint/no-inferrable-types': ['error', { ignoreProperties: true }],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/member-ordering': [
        'warn',
        {
          default: {
            memberTypes: [
              // 1. Injects (private fields initialized with inject())
              'private-field',
              // 2. Inputs (public fields starting with input or decorated)
              'public-field',
              // 3. Outputs, Signals and State (other fields)
              'field',
              // 4. Constructor
              'constructor',
              // 5. Lifecycle methods (ngOnInit, ngOnDestroy, etc.)
              'method',
              // 6. Getters and Setters
              'get',
              'set',
            ],
            order: 'alphabetically-case-insensitive',
          },
        },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: ['app', 'custom', 'dialog'],
          style: 'kebab-case',
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    languageOptions: {
      parser: angularParser,
    },
    plugins: {
      '@angular-eslint/template': angularTemplate,
    },
    rules: {
      '@angular-eslint/template/attributes-order': [
        'warn',
        {
          order: [
            'STRUCTURAL_DIRECTIVE', // Only for legacy during migration
            'ATTRIBUTE_BINDING', // e.g. [id], [class], [style]
            'INPUT_BINDING', // e.g. [user]
            'OUTPUT_BINDING', // e.g. (userChange)
            'TWO_WAY_BINDING', // e.g. [(name)]
            'TEMPLATE_REFERENCE', // e.g. #myTemplate
          ],
        },
      ],
      // 🚫 Prohibit Angular legacy syntax (use @if, @for, @switch instead)
      '@angular-eslint/template/prefer-control-flow': 'error',
    },
  },
  {
    files: ['tests/**/*.ts', '**/*.spec.ts'],
    plugins: {
      playwright: playwrightPlugin,
    },
    rules: {
      'playwright/no-skipped-test': 'warn',
      'playwright/no-element-handle': 'warn',
      'playwright/no-eval': 'error',
      'playwright/no-force-option': 'error',
      'playwright/no-focused-test': 'error',
      'playwright/no-networkidle': 'warn',
      'playwright/no-useless-await': 'error',
      'playwright/no-conditional-in-test': 'error',
    },
  },
  {
    files: ['**/*.json'],
    ignores: ['**/package-lock.json', '**/node_modules/**'],
    languageOptions: {
      parser: jsoncParser,
    },
    plugins: {
      jsonc: jsonc,
    },
    rules: {
      'jsonc/sort-keys': [
        'error',
        {
          pathPattern: '.*',
          order: { type: 'asc' },
        },
      ],
      'jsonc/no-comments': 'error',
      'jsonc/quote-props': ['error', 'always'],
      'jsonc/quotes': ['error', 'double'],
    },
  },
  {
    files: ['**/tsconfig*.json'],
    languageOptions: {
      parser: jsoncParser,
    },
    plugins: {
      jsonc: jsonc,
    },
    rules: {
      'jsonc/sort-keys': [
        'error',
        {
          pathPattern: '.*',
          order: { type: 'asc' },
        },
      ],
      'jsonc/no-comments': 'off', // Allow comments in tsconfig files
      'jsonc/quote-props': ['error', 'always'],
      'jsonc/quotes': ['error', 'double'],
    },
  },
];
