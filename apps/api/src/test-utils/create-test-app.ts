import type { Express } from 'express';
import { createApp, type ICreateAppOptions } from '../app';
import { env } from '../config/env';
import { apiRouter } from '../routes';

export const TEST_WEB_ORIGIN = env.WEB_ORIGIN;

export function createTestApp(overrides: Partial<ICreateAppOptions> = {}): Express {
  return createApp({
    trustProxyHops: env.TRUST_PROXY_HOPS,
    webOrigin: env.WEB_ORIGIN,
    apiRouter,
    ...overrides,
  });
}
