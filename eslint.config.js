import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import { reactRefresh } from 'eslint-plugin-react-refresh'
import globals from 'globals'

export default defineConfig([
  // Build output is generated, so there is nothing to check there
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended, // common JavaScript mistakes
      reactHooks.configs.flat.recommended, // Rules of Hooks and effect dependencies
      reactRefresh.configs.vite(), // keeps hot reload working
    ],
    languageOptions: {
      globals: globals.browser, // window, document, localStorage...
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
