import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import { FlatCompat } from '@eslint/eslintrc';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import prettier from 'eslint-plugin-prettier';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Use compat only for plugin "extends" that don't (fully) export flat configs
const compat = new FlatCompat({ baseDirectory: __dirname });

export default [
  // Ignore non-source files
  {
    ignores: [
      'node_modules',
      'dist',
      'build',
      '**/.eslintrc.*',
      '**/.prettierrc.*',
      '**/*.config.{js,cjs,mjs,ts}',
      '**/coverage',
      '.yarn/**',
      'index.js',
    ],
  },

  // Core ESLint "recommended"
  js.configs.recommended,

  // TypeScript: base + type-aware rules
  ...tseslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,

  // React & React Hooks "recommended"
  ...compat.extends('plugin:react/recommended'),
  ...compat.extends('plugin:react-hooks/recommended'),

  // Prettier plugin to show Prettier errors as ESLint errors
  ...compat.extends('plugin:prettier/recommended'),
  ...compat.extends('plugin:react-native/all'),

  // Custom rules

  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json',
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
      globals: {
        ...globals.es2021,
        ...globals.node,
        ...globals.jest,
        ...globals.browser,
      },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      '@typescript-eslint': tseslint.plugin,
      prettier,
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', disallowTypeAnnotations: false },
      ],
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],

      // TODO: consider enabling these later
      '@typescript-eslint/await-thenable': 'off',
      '@typescript-eslint/no-misused-promises': 'off',
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/require-await': 'off',
      '@typescript-eslint/unbound-method': 'off',

      // Prettier integration
      'prettier/prettier': 'error',

      // React Native specific rules
      'react-native/sort-styles': 'warn',
      'react-native/no-unused-styles': 'warn',
      'react-native/no-inline-styles': 'warn',
      'react-native/no-color-literals': 'warn',
      'react-native/no-raw-text': 'warn',
    },
  },
  {
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
];
