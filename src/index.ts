import 'dotenv/config';

import { server } from './apps/api/server.js';

server.start();

async function handleServerShutdown(): Promise<void> {
  await server.stop();
  process.exit(0);
}

process.on('SIGINT', handleServerShutdown);
process.on('SIGTERM', handleServerShutdown);
process.on('SIGQUIT', handleServerShutdown);
