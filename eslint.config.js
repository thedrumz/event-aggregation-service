import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import jestPlugin from 'eslint-plugin-jest';

export default tseslint.config(
  {
    ignores: ['dist/', 'node_modules/', 'coverage/']
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.ts', 'tests/**/*.ts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { project: './tsconfig.json' }
    }
  },
  {
    files: [
      'tests/**/*.test.ts',
      'tests/**/*.integration.ts',
      'tests/**/*.e2e.test.ts'
    ],
    ...jestPlugin.configs['flat/recommended']
  },
  eslintConfigPrettier
);
