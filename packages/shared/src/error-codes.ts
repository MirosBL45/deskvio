import { z } from 'zod';

export const ERROR_CODES = [
  'VALIDATION_ERROR',
  'INVALID_BODY',
  'PAYLOAD_TOO_LARGE',
  'ORIGIN_NOT_ALLOWED',
  'NOT_FOUND',
  'RATE_LIMITED',
  'INTERNAL_ERROR',
] as const;

export const errorCodeSchema = z.enum(ERROR_CODES);

export const validationIssueSchema = z.object({
  field: z.string(),
  code: z.string(),
});

export const apiErrorResponseSchema = z.object({
  error: z.object({
    code: errorCodeSchema,
    details: z.array(validationIssueSchema).optional(),
  }),
});

export type ErrorCodeType = z.infer<typeof errorCodeSchema>;
export type ValidationIssueType = z.infer<typeof validationIssueSchema>;
export type ApiErrorResponseType = z.infer<typeof apiErrorResponseSchema>;
