import { API_PREFIX } from '@deskvio/shared';
import express, { type Express } from 'express';
import { healthRouter } from './modules/health/health.routes';

export function createApp(): Express {
  const app = express();
  app.disable('x-powered-by');

  app.use(API_PREFIX, healthRouter);

  return app;
}
