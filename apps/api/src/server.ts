import { createApp } from './app';
import { env } from './config/env';
import { logger } from './lib/logger';

createApp().listen(env.PORT, (error) => {
  if (error) throw error;
  logger.info({ port: env.PORT }, 'API listening');
});
