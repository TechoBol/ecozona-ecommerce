import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

const shared = {
  plugins: { 'react-hooks': reactHooks },
  extends: [reactRefresh.configs.vite],
  languageOptions: {
    ecmaVersion: 'latest',
    globals: globals.browser,
    parserOptions: {
      ecmaFeatures: { jsx: true },
      sourceType: 'module',
    },
  },
  rules: {
    ...reactHooks.configs['recommended-latest'].rules,
  },
}

export default defineConfig([
  globalIgnores(['dist', 'android', 'node_modules']),
  {
    files: ['**/*.{js,jsx}'],
    ...shared,
    extends: [js.configs.recommended, ...shared.extends],
    rules: {
      ...shared.rules,
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^([A-Z]|_)', caughtErrors: 'none' }],
      'react-refresh/only-export-components': 'warn',
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    ...shared,
    extends: [js.configs.recommended, ...tseslint.configs.recommended, ...shared.extends],
    rules: {
      ...shared.rules,
      // hay mucho `any` heredado: se avisa, no bloquea
      '@typescript-eslint/no-explicit-any': 'warn',
      'react-refresh/only-export-components': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^([A-Z]|_)', caughtErrors: 'none' }],
    },
  },
])
