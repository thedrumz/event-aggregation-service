import 'dotenv/config';

import { server } from './apps/api/server.js';
import { closeDb } from './config/db/index.js';
import { ingestEventsJob } from './apps/jobs/ingest-events-job.js';

server.start();
ingestEventsJob.start();

async function handleServerShutdown(): Promise<void> {
  ingestEventsJob.stop();
  await server.stop();
  await closeDb();
  process.exit(0);
}

process.on('SIGINT', handleServerShutdown);
process.on('SIGTERM', handleServerShutdown);
process.on('SIGQUIT', handleServerShutdown);
