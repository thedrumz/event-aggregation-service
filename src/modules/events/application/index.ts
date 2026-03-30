import { uuidGenerator } from '../infrastructure/uuid-generator.js';
import { ingestEventsBuilder } from './ingest-events/ingest-events.js';
import { eventsAggregatorBuilder } from './ingest-events/events-aggregator.js';
import { catalogEventsProvider } from '../infrastructure/providers/catalog/index.js';
import { eventMapperBuilder } from './ingest-events/event-mapper.js';
import { eventRepository } from '../infrastructure/postgres-event-repository/index.js';
import { findEventsBuilder } from './find-events/find-events.js';
import { logger } from '@shared/infrastructure/logger/index.js';

export const ingestEvents = ingestEventsBuilder({
  aggregator: eventsAggregatorBuilder({
    providers: [catalogEventsProvider],
    logger: logger
  }),
  mapper: eventMapperBuilder(uuidGenerator()),
  eventRepository,
  logger
});

export const findEvents = findEventsBuilder({
  eventRepository
});
