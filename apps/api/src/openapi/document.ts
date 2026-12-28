import { API_PREFIX, APP_NAME, apiErrorResponseSchema } from '@deskvio/shared';
import { createDocument, type ZodOpenApiPathsObject } from 'zod-openapi';
import { healthPaths } from '../modules/health/health.openapi';

// Registry: every module adds its paths object here
const paths: ZodOpenApiPathsObject = {
  ...healthPaths,
};

export function buildOpenApiDocument(): ReturnType<typeof createDocument> {
  return createDocument({
    openapi: '3.1.0',
    info: { title: `${APP_NAME} API`, version: '1.0.0' },
    servers: [{ url: API_PREFIX }],
    paths,
    components: {
      schemas: { ApiError: apiErrorResponseSchema },
    },
  });
}
