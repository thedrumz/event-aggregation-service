import { z } from 'zod';

const envSchema = z.object({
  API_PORT: z.coerce.number().optional(),

  DB_HOST: z.string().min(1),
  DB_PORT: z.coerce.number().int().positive(),
  DB_DATABASE: z.string().min(1),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string(),
  DB_SSL: z
    .string()
    .optional()
    .transform((v) => v === 'true' || v === '1'),

  CATALOG_API_URL: z.string().min(1),

  INGEST_EVENTS_JOB_INTERVAL_MS: z.preprocess(
    (val) => (val === '' || val === undefined ? 10_000 : Number(val)),
    z.number().int().positive()
  )
});

export const env = envSchema.parse({
  API_PORT: process.env.API_PORT,

  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT,
  DB_DATABASE: process.env.DB_DATABASE,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_SSL: process.env.DB_SSL,

  CATALOG_API_URL: process.env.CATALOG_API_URL,

  INGEST_EVENTS_JOB_INTERVAL_MS: process.env.INGEST_EVENTS_JOB_INTERVAL_MS
});
