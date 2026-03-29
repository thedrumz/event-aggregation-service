import 'dotenv/config';

import { server } from './apps/api/server.js';
import { closeDb } from './config/db/index.js';

server.start();

async function handleServerShutdown(): Promise<void> {
  await server.stop();
  await closeDb();
  process.exit(0);
}

process.on('SIGINT', handleServerShutdown);
process.on('SIGTERM', handleServerShutdown);
process.on('SIGQUIT', handleServerShutdown);
