import { Event } from '@modules/events/domain/event/event.js';
import { UseCase } from '@modules/shared/application/use-case.js';
import { EventRepository } from '@modules/events/domain/event-repository.js';
import { EventsAggregator } from './events-aggregator.js';
import { EventMapper } from './event-mapper.js';

export type IngestEventsUseCase = UseCase<void, void>;

export function ingestEventsBuilder({
  aggregator,
  mapper,
  eventRepository
}: {
  aggregator: EventsAggregator;
  mapper: EventMapper;
  eventRepository: EventRepository;
}): IngestEventsUseCase {
  return async function ingestEventsUseCase(): Promise<void> {
    const externalEvents = await aggregator.getEvents();

    const events: Event[] = [];

    externalEvents.forEach((externalEvent) => {
      try {
        events.push(mapper.fromDTO(externalEvent));
      } catch (error: unknown) {
        console.error(
          'Event skipped on mapping: ',
          JSON.stringify(externalEvent, null, 2),
          error instanceof Error ? error.message : String(error)
        );
      }
    });

    await eventRepository.save(events);
  };
}
