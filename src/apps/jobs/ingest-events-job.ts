import { env } from '@config/env.js';
import { ingestEvents } from '@modules/events/application/index.js';
import { logger } from '@shared/infrastructure/logger/index.js';
import { schedulerBuilder } from '@shared/infrastructure/scheduler/scheduler.js';

export const ingestEventsJob = schedulerBuilder({
  options: {
    intervalMs: env.INGEST_EVENTS_JOB_INTERVAL_MS,
    task: ingestEvents
  },
  logger
});
