import type { ValidationIssueType } from '@deskvio/shared';
import type { Request, RequestHandler } from 'express';
import type { z } from 'zod';
import { AppError } from '../lib/app-error';

const SOURCES = ['body', 'params', 'query'] as const;

type SourceType = (typeof SOURCES)[number];

export type ValidationSchemasType = Partial<Record<SourceType, z.ZodType>>;

function toIssues(error: z.ZodError, source: SourceType): ValidationIssueType[] {
  return error.issues.map((issue) => ({
    field: issue.path.map(String).join('.') || source,
    code: issue.code,
  }));
}

function assign(req: Request, source: SourceType, value: unknown): void {
  // Express 5 exposes req.query as a getter, so it is redefined instead of assigned
  Object.defineProperty(req, source, {
    value,
    writable: true,
    enumerable: true,
    configurable: true,
  });
}

export function validate(schemas: ValidationSchemasType): RequestHandler {
  return (req, _res, next) => {
    const issues: ValidationIssueType[] = [];
    const parsed: Partial<Record<SourceType, unknown>> = {};

    for (const source of SOURCES) {
      const schema = schemas[source];
      if (!schema) continue;

      const result = schema.safeParse(req[source]);
      if (result.success) parsed[source] = result.data;
      else issues.push(...toIssues(result.error, source));
    }

    if (issues.length > 0) throw new AppError('VALIDATION_ERROR', 400, issues);

    for (const source of SOURCES) {
      if (source in parsed) assign(req, source, parsed[source]);
    }
    next();
  };
}
