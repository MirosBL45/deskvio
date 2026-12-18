import type { ApiErrorResponseType } from '@deskvio/shared';
import type { ErrorRequestHandler, RequestHandler } from 'express';
import { AppError } from '../lib/app-error';

interface IBodyParserError {
  type: string;
  status: number;
}

// express.json() rejects malformed or oversized bodies with an http-error that carries a `type`
function isBodyParserError(err: unknown): err is IBodyParserError {
  return (
    err instanceof Error &&
    'type' in err &&
    typeof err.type === 'string' &&
    'status' in err &&
    typeof err.status === 'number' &&
    err.status >= 400 &&
    err.status < 500
  );
}

function toAppError(err: unknown): AppError {
  if (err instanceof AppError) return err;
  if (isBodyParserError(err)) {
    return err.type === 'entity.too.large'
      ? new AppError('PAYLOAD_TOO_LARGE', 413)
      : new AppError('INVALID_BODY', 400);
  }
  return new AppError('INTERNAL_ERROR', 500);
}

export const notFoundHandler: RequestHandler = () => {
  throw new AppError('NOT_FOUND', 404);
};

export const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  const appError = toAppError(err);
  // pino-http logs res.err in its single "request errored" line, with the request id and the real stack
  if (appError.status >= 500) res.err = err instanceof Error ? err : new Error(String(err));

  // Only the code (and validation details) leave the server: never a message or a stack trace
  const body: ApiErrorResponseType = {
    error: appError.details
      ? { code: appError.code, details: appError.details }
      : { code: appError.code },
  };
  res.status(appError.status).json(body);
};
