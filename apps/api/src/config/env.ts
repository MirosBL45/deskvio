import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  TRUST_PROXY_HOPS: z.coerce.number().int().min(0).default(0),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
  // Normalized to a bare origin, because the browser's Origin header never has a path or trailing slash
  WEB_ORIGIN: z.url({ protocol: /^https?$/ }).transform((value) => new URL(value).origin),
  UPSTASH_REDIS_REST_URL: z.url({ protocol: /^https?$/ }),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1),
});

export type EnvType = z.infer<typeof envSchema>;

function loadEnv(source: NodeJS.ProcessEnv): EnvType {
  // `KEY=` in .env counts as missing, so defaults apply and required keys fail as required
  const definedEnv = Object.fromEntries(Object.entries(source).filter(([, value]) => value !== ''));
  const result = envSchema.safeParse(definedEnv);

  if (!result.success) {
    process.stderr.write(`Invalid environment variables:\n${z.prettifyError(result.error)}\n`);
    process.exit(1);
  }
  return result.data;
}

export const env = loadEnv(process.env);
