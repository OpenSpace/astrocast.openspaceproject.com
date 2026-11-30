import { tsLint } from '@openspace/shared-configs/eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx,js}'],
    ignores: ['**/*.d.ts'],
    extends: [tsLint],
    languageOptions: {
      globals: globals.node
    },
    rules: {
      'no-console': 'warn'
    }
  }
]);
