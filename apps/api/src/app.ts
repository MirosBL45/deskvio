import { API_PREFIX } from '@deskvio/shared';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type Express, type Router } from 'express';
import helmet from 'helmet';
import { env } from './config/env';
import { errorHandler, notFoundHandler } from './middleware/error-handler';
import { originCheck } from './middleware/origin-check';
import { requestLogger } from './middleware/request-logger';
import { docsRouter } from './openapi/docs.routes';
import { apiRouter } from './routes';

const JSON_BODY_LIMIT = '100kb';

export interface ICreateAppOptions {
  trustProxyHops: number;
  webOrigin: string;
  apiRouter: Router;
}

const defaultOptions: ICreateAppOptions = {
  trustProxyHops: env.TRUST_PROXY_HOPS,
  webOrigin: env.WEB_ORIGIN,
  apiRouter,
};

export function createApp(options: ICreateAppOptions = defaultOptions): Express {
  const app = express();
  app.disable('x-powered-by');
  // A hop count, never `true`: trusting every X-Forwarded-For entry would let clients spoof req.ip
  app.set('trust proxy', options.trustProxyHops);

  app.use(requestLogger);
  app.use(
    helmet({
      contentSecurityPolicy: {
        // Over plain http on localhost the browser would rewrite Swagger UI assets to https and fail
        directives: { upgradeInsecureRequests: env.NODE_ENV === 'production' ? [] : null },
      },
    }),
  );
  app.use(cors({ origin: options.webOrigin, credentials: true }));
  app.use(originCheck(options.webOrigin));
  app.use(express.json({ limit: JSON_BODY_LIMIT }));
  app.use(cookieParser());

  app.use(docsRouter);
  app.use(API_PREFIX, options.apiRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
