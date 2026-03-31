import 'dotenv/config';

import { server } from './apps/api/server.js';
import { closeDb } from './config/db/index.js';
import { ingestEventsJob } from './apps/jobs/ingest-events-job.js';

async function bootstrap(): Promise<void> {
  await server.start();
  ingestEventsJob.start();

  async function shutdown(): Promise<void> {
    ingestEventsJob.stop();
    await server.stop();
    await closeDb();
    process.exit(0);
  }

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
  process.on('SIGQUIT', shutdown);
}

bootstrap();
