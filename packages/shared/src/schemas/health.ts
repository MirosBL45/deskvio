import { z } from 'zod';

export const healthResponseSchema = z.object({
  status: z.literal('ok'),
});

export type HealthResponseType = z.infer<typeof healthResponseSchema>;
