export interface DbClient {
  query<T = unknown>({
    sql,
    values
  }: {
    sql: string;
    values?: unknown[];
  }): Promise<T[]>;
}
