import { z } from 'zod';

export const healthCheckStatusSchema = z.enum(['ok', 'error']);

export const healthResponseSchema = z.object({
  status: healthCheckStatusSchema,
  checks: z.object({
    database: healthCheckStatusSchema,
    redis: healthCheckStatusSchema,
  }),
});

export type HealthCheckStatusType = z.infer<typeof healthCheckStatusSchema>;
export type HealthResponseType = z.infer<typeof healthResponseSchema>;
