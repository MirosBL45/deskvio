import type { Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { AppError } from '../lib/app-error';
import { validate } from './validate';

function fakeRequest(source: { body?: unknown; params?: unknown; query?: unknown }): Request {
  const req = { body: source.body, params: source.params ?? {} };
  // Mirrors Express 5, where req.query is a read-only getter
  Object.defineProperty(req, 'query', { get: () => source.query ?? {}, configurable: true });
  return req as unknown as Request;
}

function run(schemas: Parameters<typeof validate>[0], req: Request): unknown {
  const next = vi.fn();
  try {
    validate(schemas)(req, {} as Response, next);
  } catch (error) {
    return error;
  }
  expect(next).toHaveBeenCalledOnce();
  return undefined;
}

describe('validate', () => {
  const schemas = {
    body: z.object({ email: z.email() }),
    params: z.object({ id: z.string().min(3) }),
    query: z.object({ page: z.coerce.number().int().min(1) }),
  };

  it('replaces body, params and query with the parsed values', () => {
    const req = fakeRequest({
      body: { email: 'ana@example.com', extra: true },
      params: { id: 'abc' },
      query: { page: '2' },
    });

    expect(run(schemas, req)).toBeUndefined();
    expect(req.body).toEqual({ email: 'ana@example.com' });
    expect(req.params).toEqual({ id: 'abc' });
    expect(req.query).toEqual({ page: 2 });
  });

  it('collects issues from every source into a VALIDATION_ERROR', () => {
    const req = fakeRequest({ body: { email: 'not-an-email' }, params: { id: 'a' }, query: {} });

    const error = run(schemas, req);

    expect(error).toBeInstanceOf(AppError);
    expect(error).toMatchObject({
      code: 'VALIDATION_ERROR',
      status: 400,
      details: [
        { field: 'email', code: 'invalid_format' },
        { field: 'id', code: 'too_small' },
        { field: 'page', code: 'invalid_type' },
      ],
    });
  });

  it('names the source when the whole value is invalid', () => {
    const error = run({ body: schemas.body }, fakeRequest({ body: undefined }));

    expect(error).toMatchObject({ details: [{ field: 'body', code: 'invalid_type' }] });
  });

  it('leaves the request untouched when validation fails', () => {
    const req = fakeRequest({ body: { email: 'ana@example.com' }, query: { page: '0' } });

    run(schemas, req);

    expect(req.query).toEqual({ page: '0' });
  });
});
