import { describe, expect, it } from 'vitest';
import { ApiError } from './api-client';
import { shouldRetry } from './query-client';

describe('shouldRetry', () => {
  it.each([400, 401, 404, 429])('never retries a %i response', (status) => {
    expect(shouldRetry(0, new ApiError('UNKNOWN_ERROR', status))).toBe(false);
  });

  it.each([
    ['network errors', new ApiError('NETWORK_ERROR', 0)],
    ['server errors', new ApiError('INTERNAL_ERROR', 500)],
  ])('retries %s twice', (_name, error) => {
    expect([0, 1, 2].map((failureCount) => shouldRetry(failureCount, error))).toEqual([
      true,
      true,
      false,
    ]);
  });
});
