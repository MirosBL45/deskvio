import type { NextFunction, Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { AppError } from '../lib/app-error';
import { errorHandler } from './error-handler';

function respond(err: unknown) {
  const res = {
    headersSent: false,
    err: undefined as Error | undefined,
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };
  errorHandler(err, {} as Request, res as unknown as Response, vi.fn() as NextFunction);
  return res;
}

function handle(err: unknown): { status: number; body: unknown } {
  const res = respond(err);
  const [status] = res.status.mock.calls[0] as [number];
  const [body] = res.json.mock.calls[0] as [unknown];
  return { status, body };
}

describe('errorHandler', () => {
  it('hides the message and stack of unexpected errors', () => {
    const { status, body } = handle(new Error('connection string postgres://secret'));

    expect(status).toBe(500);
    expect(body).toEqual({ error: { code: 'INTERNAL_ERROR' } });
    expect(JSON.stringify(body)).not.toMatch(/secret|stack|at /);
  });

  it('hands unexpected errors to the request logger, but not client errors', () => {
    const error = new Error('boom');

    expect(respond(error).err).toBe(error);
    expect(respond(new AppError('NOT_FOUND', 404)).err).toBeUndefined();
  });

  it('returns the code and status of an AppError', () => {
    expect(handle(new AppError('NOT_FOUND', 404))).toEqual({
      status: 404,
      body: { error: { code: 'NOT_FOUND' } },
    });
  });

  it('returns validation details', () => {
    const details = [{ field: 'email', code: 'invalid_format' }];

    expect(handle(new AppError('VALIDATION_ERROR', 400, details)).body).toEqual({
      error: { code: 'VALIDATION_ERROR', details },
    });
  });

  it('maps body parser errors to client errors', () => {
    const tooLarge = Object.assign(new Error('too large'), {
      type: 'entity.too.large',
      status: 413,
    });
    const malformed = Object.assign(new Error('bad json'), {
      type: 'entity.parse.failed',
      status: 400,
    });

    expect(handle(tooLarge)).toEqual({
      status: 413,
      body: { error: { code: 'PAYLOAD_TOO_LARGE' } },
    });
    expect(handle(malformed)).toEqual({ status: 400, body: { error: { code: 'INVALID_BODY' } } });
  });

  it('delegates to Express when the response has already started', () => {
    const next = vi.fn();
    const error = new Error('late');
    errorHandler(error, {} as Request, { headersSent: true } as Response, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});
