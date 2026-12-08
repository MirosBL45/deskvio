import type { HealthResponseType } from '@deskvio/shared';
import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/health', (_req, res) => {
  const body: HealthResponseType = { status: 'ok' };
  res.json(body);
});
