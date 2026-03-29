import { DbClient } from '@shared/infrastructure/db/db-client.js';
import { Pool } from 'pg';

interface PostgresConfig {
  user: string;
  password: string;
  host: string;
  port: number;
  database: string;
  ssl: boolean;
}

export function postgresPoolBuilder(config: PostgresConfig): Pool {
  return new Pool({
    ...config,
    ssl: config.ssl ? { rejectUnauthorized: false } : undefined
  });
}

export function postgresClientFromPool(pool: Pool): DbClient {
  return {
    async query<T = unknown>({
      sql,
      values
    }: {
      sql: string;
      values?: unknown[];
    }): Promise<T[]> {
      const { rows } = await pool.query(sql, values);
      return rows;
    }
  };
}
