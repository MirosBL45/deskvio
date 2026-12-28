import type { RequestHandler } from 'express';
import { AppError } from '../lib/app-error';

const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

// CSRF defense on top of SameSite=Lax cookies: state changes are accepted only from the web app's origin
export function originCheck(allowedOrigin: string): RequestHandler {
  return (req, _res, next) => {
    if (STATE_CHANGING_METHODS.has(req.method) && req.get('origin') !== allowedOrigin) {
      throw new AppError('ORIGIN_NOT_ALLOWED', 403);
    }
    next();
  };
}
