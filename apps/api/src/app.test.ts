import { API_PREFIX } from '@deskvio/shared';
import { Router } from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestApp, TEST_WEB_ORIGIN } from './test-utils/create-test-app';

const mocks = vi.hoisted(() => ({
  queryRaw: vi.fn(),
  ping: vi.fn(),
}));

vi.mock('./lib/db', () => ({ db: { $queryRaw: mocks.queryRaw } }));
vi.mock('./lib/redis', () => ({ redis: { ping: mocks.ping } }));

describe('app', () => {
  beforeEach(() => {
    mocks.queryRaw.mockResolvedValue([{ '?column?': 1 }]);
    mocks.ping.mockResolvedValue('PONG');
  });

  describe('health', () => {
    it('returns 200 when the database and Redis respond', async () => {
      const res = await request(createTestApp()).get(`${API_PREFIX}/health`);

      expect(res.status).toBe(200);
      expect(res.body).toEqual({ status: 'ok', checks: { database: 'ok', redis: 'ok' } });
    });

    it('returns 503 when a dependency fails', async () => {
      mocks.ping.mockRejectedValue(new Error('connection refused'));

      const res = await request(createTestApp()).get(`${API_PREFIX}/health`);

      expect(res.status).toBe(503);
      expect(res.body).toEqual({ status: 'error', checks: { database: 'ok', redis: 'error' } });
    });
  });

  describe('errors', () => {
    it('returns NOT_FOUND for an unknown route', async () => {
      const res = await request(createTestApp()).get(`${API_PREFIX}/does-not-exist`);

      expect(res.status).toBe(404);
      expect(res.body).toEqual({ error: { code: 'NOT_FOUND' } });
    });

    it('returns INVALID_BODY for malformed JSON', async () => {
      const res = await request(createTestApp())
        .post(`${API_PREFIX}/health`)
        .set('Origin', TEST_WEB_ORIGIN)
        .set('Content-Type', 'application/json')
        .send('{"broken":');

      expect(res.status).toBe(400);
      expect(res.body).toEqual({ error: { code: 'INVALID_BODY' } });
    });
  });

  describe('origin check', () => {
    it('rejects a state-changing request from another origin', async () => {
      const res = await request(createTestApp())
        .post(`${API_PREFIX}/health`)
        .set('Origin', 'https://evil.example');

      expect(res.status).toBe(403);
      expect(res.body).toEqual({ error: { code: 'ORIGIN_NOT_ALLOWED' } });
    });

    it('rejects a state-changing request without an Origin header', async () => {
      const res = await request(createTestApp()).delete(`${API_PREFIX}/health`);

      expect(res.status).toBe(403);
    });

    it('lets a request from the web origin through', async () => {
      const res = await request(createTestApp())
        .post(`${API_PREFIX}/health`)
        .set('Origin', TEST_WEB_ORIGIN);

      expect(res.status).toBe(404);
    });

    it('does not check safe methods', async () => {
      const res = await request(createTestApp())
        .get(`${API_PREFIX}/health`)
        .set('Origin', 'https://evil.example');

      expect(res.status).toBe(200);
    });
  });

  describe('security headers and request id', () => {
    it('sets helmet and CORS headers, a request id, and hides Express', async () => {
      const res = await request(createTestApp())
        .get(`${API_PREFIX}/health`)
        .set('Origin', TEST_WEB_ORIGIN);

      expect(res.headers['x-content-type-options']).toBe('nosniff');
      expect(res.headers['access-control-allow-origin']).toBe(TEST_WEB_ORIGIN);
      expect(res.headers['access-control-allow-credentials']).toBe('true');
      expect(res.headers['x-request-id']).toMatch(/^[0-9a-f-]{36}$/);
      expect(res.headers['x-powered-by']).toBeUndefined();
    });
  });

  describe('docs', () => {
    it('serves the OpenAPI document with the health endpoint', async () => {
      const res = await request(createTestApp()).get('/docs.json');

      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({ openapi: '3.1.0', servers: [{ url: API_PREFIX }] });
      expect(res.body).toHaveProperty(['paths', '/health', 'get']);
    });

    it('serves Swagger UI', async () => {
      const res = await request(createTestApp()).get('/docs/');

      expect(res.status).toBe(200);
      expect(res.text).toContain('swagger-ui');
    });
  });

  describe('trust proxy', () => {
    const ipRouter = Router().get('/ip', (req, res) => {
      res.json({ ip: req.ip });
    });

    it('ignores X-Forwarded-For when no proxy is trusted', async () => {
      const app = createTestApp({ trustProxyHops: 0, apiRouter: ipRouter });

      const res = await request(app).get(`${API_PREFIX}/ip`).set('X-Forwarded-For', '203.0.113.9');

      expect(res.body).toEqual({ ip: expect.stringMatching(/127\.0\.0\.1|::1/) as unknown });
    });

    it('takes the address added by the trusted proxy, not one sent by the client', async () => {
      const app = createTestApp({ trustProxyHops: 1, apiRouter: ipRouter });

      const res = await request(app)
        .get(`${API_PREFIX}/ip`)
        .set('X-Forwarded-For', '198.51.100.66, 203.0.113.9');

      expect(res.body).toEqual({ ip: '203.0.113.9' });
    });
  });
});
