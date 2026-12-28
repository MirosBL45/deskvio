import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const ENV_MODULE = resolve(import.meta.dirname, 'env.ts');

// Runs env.ts in a separate process, because a failed validation exits the process
function loadEnvWith(overrides: Record<string, string>): { status: number | null; stderr: string } {
  const result = spawnSync(process.execPath, ['--import', 'tsx', ENV_MODULE], {
    env: { ...process.env, ...overrides },
    encoding: 'utf8',
  });
  return { status: result.status, stderr: result.stderr };
}

describe('env', () => {
  it('loads a valid environment', () => {
    expect(loadEnvWith({}).status).toBe(0);
  });

  it('exits and names the variable when a required one is missing', () => {
    const { status, stderr } = loadEnvWith({ DATABASE_URL: '' });

    expect(status).toBe(1);
    expect(stderr).toContain('Invalid environment variables');
    expect(stderr).toContain('DATABASE_URL');
  });

  it('rejects an invalid value', () => {
    const { status, stderr } = loadEnvWith({ TRUST_PROXY_HOPS: '-1' });

    expect(status).toBe(1);
    expect(stderr).toContain('TRUST_PROXY_HOPS');
  });
});
