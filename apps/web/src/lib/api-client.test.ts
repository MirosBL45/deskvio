import { healthResponseSchema } from '@deskvio/shared';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError, apiRequest } from './api-client';

const healthy = { status: 'ok', checks: { database: 'ok', redis: 'ok' } };
const unhealthy = { status: 'error', checks: { database: 'error', redis: 'ok' } };

function mockFetch(implementation: typeof fetch) {
  const fetchMock = vi.fn(implementation);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function mockResponse(status: number, body: unknown) {
  return mockFetch(() => Promise.resolve(Response.json(body, { status })));
}

async function catchApiError(request: Promise<unknown>): Promise<ApiError> {
  const error = await request.then(
    () => undefined,
    (reason: unknown) => reason,
  );
  if (!(error instanceof ApiError)) {
    throw new Error('Expected an ApiError', { cause: error });
  }
  return error;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe('configuration', () => {
  it('fails on load when VITE_API_URL is missing', async () => {
    vi.stubEnv('VITE_API_URL', '');
    vi.resetModules();

    await expect(import('./api-client')).rejects.toThrow('VITE_API_URL is not set');
  });
});

describe('apiRequest', () => {
  it('sends cookies to the versioned URL and returns the parsed body', async () => {
    const fetchMock = mockResponse(200, healthy);

    await expect(apiRequest('/health', { schema: healthResponseSchema })).resolves.toEqual(healthy);
    expect(fetchMock).toHaveBeenCalledWith(
      'http://api.test/api/v1/health',
      expect.objectContaining({ credentials: 'include', method: 'GET', body: undefined }),
    );
  });

  it('sends the body as JSON', async () => {
    const fetchMock = mockResponse(200, healthy);

    await apiRequest('/health', {
      schema: healthResponseSchema,
      method: 'POST',
      body: { name: 'Taskmint' },
    });

    const init = fetchMock.mock.calls[0]?.[1];
    expect(init?.body).toBe('{"name":"Taskmint"}');
    expect(new Headers(init?.headers).get('Content-Type')).toBe('application/json');
  });

  it('maps an API error to ApiError with code, status and details', async () => {
    const details = [{ field: 'body.email', code: 'invalid_format' }];
    mockResponse(400, { error: { code: 'VALIDATION_ERROR', details } });

    const error = await catchApiError(apiRequest('/health', { schema: healthResponseSchema }));

    expect(error).toMatchObject({ code: 'VALIDATION_ERROR', status: 400, details });
  });

  it('returns the body of an accepted non-2xx status', async () => {
    mockResponse(503, unhealthy);

    await expect(
      apiRequest('/health', { schema: healthResponseSchema, acceptStatuses: [503] }),
    ).resolves.toEqual(unhealthy);
  });

  it('uses UNKNOWN_ERROR when an error response is not in the API format', async () => {
    mockFetch(() => Promise.resolve(new Response('<h1>Bad gateway</h1>', { status: 502 })));

    const error = await catchApiError(apiRequest('/health', { schema: healthResponseSchema }));

    expect(error).toMatchObject({ code: 'UNKNOWN_ERROR', status: 502, details: [] });
  });

  it('uses UNKNOWN_ERROR when a successful response does not match the schema', async () => {
    mockResponse(200, { status: 'ok' });

    const error = await catchApiError(apiRequest('/health', { schema: healthResponseSchema }));

    expect(error).toMatchObject({ code: 'UNKNOWN_ERROR', status: 200 });
  });

  it('uses NETWORK_ERROR when the API is not reachable', async () => {
    mockFetch(() => Promise.reject(new TypeError('Failed to fetch')));

    const error = await catchApiError(apiRequest('/health', { schema: healthResponseSchema }));

    expect(error).toMatchObject({ code: 'NETWORK_ERROR', status: 0 });
  });

  it('passes a cancelled request through instead of reporting a network error', async () => {
    const controller = new AbortController();
    controller.abort();
    mockFetch((_url, init) => Promise.reject(init?.signal?.reason as Error));

    await expect(
      apiRequest('/health', { schema: healthResponseSchema, signal: controller.signal }),
    ).rejects.toMatchObject({ name: 'AbortError' });
  });
});
