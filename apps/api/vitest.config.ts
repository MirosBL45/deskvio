import { defineProject } from 'vitest/config';

export default defineProject({
  test: {
    name: 'api',
    environment: 'node',
    // Fixed local values so tests never depend on a developer's .env
    env: {
      NODE_ENV: 'test',
      TRUST_PROXY_HOPS: '0',
      DATABASE_URL: 'postgresql://deskvio:deskvio@localhost:5432/deskvio_test',
      WEB_ORIGIN: 'http://localhost:5173',
      UPSTASH_REDIS_REST_URL: 'http://localhost:8079',
      UPSTASH_REDIS_REST_TOKEN: 'local_dev_token',
    },
  },
});
