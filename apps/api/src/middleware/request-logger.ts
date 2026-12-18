import { randomUUID } from 'node:crypto';
import type { SerializedRequest, SerializedResponse } from 'pino';
import { pinoHttp } from 'pino-http';
import { logger } from '../lib/logger';

export const REQUEST_ID_HEADER = 'X-Request-Id';

export const requestLogger = pinoHttp({
  logger,
  // Always generated server-side, so a client cannot forge or collide request ids in the logs
  genReqId: (_req, res) => {
    const id = randomUUID();
    res.setHeader(REQUEST_ID_HEADER, id);
    return id;
  },
  customLogLevel: (_req, res, err) => {
    if (err || res.statusCode >= 500) return 'error';
    return res.statusCode >= 400 ? 'warn' : 'info';
  },
  // Headers (cookies, auth), body and query string are never logged: they can carry tokens and personal data
  serializers: {
    req: (req: SerializedRequest) => ({
      id: req.id,
      method: req.method,
      path: req.url.split('?')[0],
    }),
    res: (res: SerializedResponse) => ({ statusCode: res.statusCode }),
  },
});
