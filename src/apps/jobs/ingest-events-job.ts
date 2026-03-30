import { env } from '@config/env.js';
import { schedulerBuilder } from '@shared/infrastructure/scheduler/scheduler.js';
import { ingestEvents } from '@modules/events/application/index.js';

export const ingestEventsJob = schedulerBuilder({
  intervalMs: env.INGEST_EVENTS_JOB_INTERVAL_MS,
  task: ingestEvents
});
