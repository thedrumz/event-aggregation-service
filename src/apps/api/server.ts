import type { Server } from 'http';
import { env } from '@config/env.js';
import { Nullable } from '@shared/utils/nullable.js';
import { isNil } from '@shared/utils/type-checkers.js';
import app from './app.js';

const DEFAULT_PORT = 8080;
export const port = env.API_PORT ?? DEFAULT_PORT;

function serverBuilder() {
  let server: Nullable<Server> = null;

  return {
    start(): Promise<void> {
      return new Promise((resolve) => {
        if (!isNil(server)) {
          resolve();
          return;
        }

        server = app.listen(port, () => {
          process.stdout.write(`Server listening on port ${port}\n`);
          resolve();
        });
      });
    },

    stop(): Promise<void> {
      return new Promise((resolve) => {
        if (isNil(server)) {
          resolve();
          return;
        }

        server.close(() => {
          server = null;
          resolve();
        });
      });
    }
  };
}

export const server = serverBuilder();
