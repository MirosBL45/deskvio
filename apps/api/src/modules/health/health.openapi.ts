import { healthResponseSchema } from '@deskvio/shared';
import type { ZodOpenApiPathsObject } from 'zod-openapi';

const healthResponse = healthResponseSchema.meta({ id: 'HealthResponse' });

export const healthPaths: ZodOpenApiPathsObject = {
  '/health': {
    get: {
      tags: ['Health'],
      summary: 'Check that the API, the database and Redis are reachable',
      responses: {
        '200': {
          description: 'Every dependency is reachable',
          content: { 'application/json': { schema: healthResponse } },
        },
        '503': {
          description: 'At least one dependency is unreachable',
          content: { 'application/json': { schema: healthResponse } },
        },
      },
    },
  },
};
