import js from '@eslint/js';
import json from '@eslint/json';
import markdown from '@eslint/markdown';
import parserTypeScript from '@typescript-eslint/parser';
import { defineConfig } from 'eslint/config';
import importPlugin from 'eslint-plugin-import';
import pluginPrettier from 'eslint-plugin-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  {
    // Archivos a ignorar
    ignores: ['dist', 'node_modules', 'coverage', '*.log', '.env*'],
  },
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parser: parserTypeScript,
      parserOptions: {
        project: './tsconfig.json',   // 👈 apunta a tu tsconfig
        tsconfigRootDir: import.meta.dirname, // asegura path correcto
      },
      globals: globals.node,
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      prettier: pluginPrettier,
      import: importPlugin,
    },
    extends: [
      js.configs.recommended, // equivalente a eslint:recommended
      ...tseslint.configs.recommended, // TS recomendado
    ],
    rules: {
      // TS strictness
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_', // permite _req, _res, _next
          varsIgnorePattern: '^_', // permite const _tmp
          caughtErrorsIgnorePattern: '^_', // permite try { } catch(_err) { }
        },
      ],
      '@typescript-eslint/ban-ts-comment': 'off',

      // Estilo/código backend
      'no-console': 'off', // logs en backend son normales
      'no-param-reassign': 'off',
      'no-unused-expressions': 'off',
      'no-use-before-define': 'off',
      'no-nested-ternary': 'off',

      // Orden de imports (mejor legibilidad)
      'import/order': [
        'warn',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index'],
          ],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],

      // Prettier como error
      'prettier/prettier': 'error',
    },
  },
  // JSON
  {
    files: ['**/*.json'],
    plugins: { json },
    language: 'json/json',
    extends: ['json/recommended'],
  },
  // JSONC
  {
    files: ['**/*.jsonc'],
    plugins: { json },
    language: 'json/jsonc',
    extends: ['json/recommended'],
  },
  // JSON5
  {
    files: ['**/*.json5'],
    plugins: { json },
    language: 'json/json5',
    extends: ['json/recommended'],
  },
  // Markdown
  {
    files: ['**/*.md'],
    plugins: { markdown },
    language: 'markdown/gfm',
    extends: ['markdown/recommended'],
  },
]);
