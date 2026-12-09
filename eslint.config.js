import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default [
  { ignores: ['dist', 'src/components/layout/**', 'src/components/articles/**', 'src/components/capabilities/**', 'src/components/feedbacks/**', 'src/components/forms/**', 'src/components/generic/**', 'src/components/modals/**', 'src/components/nav/**', 'src/components/sections/**', 'src/components/widgets/**', 'src/components/wrappers/**', 'src/components/Portfolio.jsx', 'src/components/Preloader.jsx', 'src/helpers/**', 'src/hooks/**', 'src/providers/**'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]|^motion$' }],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
]
