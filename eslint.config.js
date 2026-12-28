import { react } from '@digitalcanopy/eslint-config/react';
import { staged } from '@digitalcanopy/eslint-config/staged';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import { defineConfig, globalIgnores } from 'eslint/config';

// Ecosystem lint rollout migration (2026-12): shared strict config layered
// in, staged burndown last so its severities win. react-refresh stays as the
// repo-local layer (vite HMR hygiene — not part of the shared config).
// This is a pure-JavaScript repo; the typescript-eslint base in the shared
// config no-ops on JS-specific syntax but keeps the uniform rule surface.
// Ratchet lives in the lint script (--max-warnings N).
export default defineConfig([
  globalIgnores(['dist']),
  ...react,
  {
    files: ['**/*.{js,jsx}'],
    extends: [reactRefresh.configs.vite],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  staged,
  {
    settings: { react: { version: '19.0.0' } },
  },
]);
