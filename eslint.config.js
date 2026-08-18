import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

export default [
  // 1. Global Ignores (Replaces .eslintignore)
  {
    ignores: ['node_modules', 'dist', 'coverage', '.git'],
  },

  // 2. Base ESLint Recommended Rules
  js.configs.recommended,

  // 3. TypeScript Recommended Rules
  ...tseslint.configs.recommended,

  // 4. Project Specific Configuration
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_' },
      ],
      'no-console': 'warn',
    },
  },

  // 5. Prettier (Must be last to override formatting rules)
  prettier,
];
