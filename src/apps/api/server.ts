import type { Server } from 'http';
import app from './app.js';

const parsed = Number(process.env.API_PORT);
export const port = Number.isFinite(parsed) && parsed > 0 ? parsed : 8080;

function serverBuilder() {
  let server: Server | null = null;

  return {
    start(): void {
      if (server !== null) {
        return;
      }
      server = app.listen(port, () => {
        process.stdout.write(`Server listening on port ${port}\n`);
      });
    },

    async stop(): Promise<void> {
      if (server !== null) {
        server.close();
        server = null;
      }
    }
  };
}

export const server = serverBuilder();
