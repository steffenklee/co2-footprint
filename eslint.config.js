import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  {
    ignores: ['dist/**', 'coverage/**', 'playwright-report/**', 'test-results/**'],
  },
  js.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
    },
    rules: {
      // Sicherheitsleitplanken gegen das Ausführen eingeschleusten Codes
      'vue/no-v-html': 'error',
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
    },
  },
  {
    // Im Anwendungscode sind HTML-Senken grundsätzlich verboten.
    files: ['src/**/*.{js,vue}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'MemberExpression[property.name=/^(innerHTML|outerHTML)$/]',
          message: 'innerHTML/outerHTML ist verboten. Inhalte bitte als Text ausgeben (Vue-Interpolation oder textContent).',
        },
        {
          selector: 'CallExpression[callee.property.name=/^(insertAdjacentHTML|write|writeln)$/]',
          message: 'HTML-Strings dürfen nicht in das Dokument geschrieben werden.',
        },
      ],
    },
  },
  {
    files: ['tests/**', 'e2e/**', '*.config.js'],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
]
