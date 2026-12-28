import { defineProject } from 'vitest/config';

export default defineProject({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    name: 'web',
    environment: 'node',
    env: {
      VITE_API_URL: 'http://api.test/api',
    },
  },
});
