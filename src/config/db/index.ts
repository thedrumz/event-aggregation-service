import { env } from '@config/env.js';
import {
  postgresClientFromPool,
  postgresPoolBuilder
} from './postgres/postgres.js';

const poolConfig = {
  host: env.DB_HOST,
  port: env.DB_PORT,
  database: env.DB_DATABASE,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  ssl: env.DB_SSL
};

export const pool = postgresPoolBuilder(poolConfig);

export const dbClient = postgresClientFromPool(pool);

export async function closeDb(): Promise<void> {
  await pool.end();
}
