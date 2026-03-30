import { Event } from '@modules/events/domain/event/event.js';
import { UseCase } from '@modules/shared/application/use-case.js';
import { EventRepository } from '@modules/events/domain/event-repository.js';
import { EventsAggregator } from './events-aggregator.js';
import { EventMapper } from './event-mapper.js';
import { Logger } from '@shared/infrastructure/logger/logger.js';

export type IngestEventsUseCase = UseCase<void, void>;

export function ingestEventsBuilder({
  aggregator,
  mapper,
  eventRepository,
  logger
}: {
  aggregator: EventsAggregator;
  mapper: EventMapper;
  eventRepository: EventRepository;
  logger: Logger;
}): IngestEventsUseCase {
  return async function ingestEventsUseCase(): Promise<void> {
    const externalEvents = await aggregator.getEvents();

    const events: Event[] = [];

    externalEvents.forEach((externalEvent) => {
      try {
        events.push(mapper.fromDTO(externalEvent));
      } catch (error: unknown) {
        logger.error('Event skipped on mapping: ', {
          externalEvent,
          error: error instanceof Error ? error.message : String(error)
        });
      }
    });

    await eventRepository.save(events);
  };
}
