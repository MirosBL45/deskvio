import type { HealthCheckStatusType, HealthResponseType } from '@deskvio/shared';
import { db } from '../../lib/db';
import { redis } from '../../lib/redis';

const CHECK_TIMEOUT_MS = 2000;

// A dependency that hangs must not hang the health endpoint (the hosting probe would time out instead)
async function runCheck(check: () => Promise<unknown>): Promise<HealthCheckStatusType> {
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => reject(new Error('Health check timed out')), CHECK_TIMEOUT_MS);
  });

  try {
    await Promise.race([check(), timeout]);
    return 'ok';
  } catch {
    return 'error';
  } finally {
    clearTimeout(timer);
  }
}

export async function getHealth(): Promise<HealthResponseType> {
  const [database, redisStatus] = await Promise.all([
    runCheck(() => db.$queryRaw`SELECT 1`),
    runCheck(() => redis.ping()),
  ]);

  const status = database === 'ok' && redisStatus === 'ok' ? 'ok' : 'error';
  return { status, checks: { database, redis: redisStatus } };
}
