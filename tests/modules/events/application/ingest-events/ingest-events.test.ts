import {
  ingestEventsBuilder,
  IngestEventsUseCase
} from '@modules/events/application/ingest-events/ingest-events.js';
import { EventsAggregator } from '@modules/events/application/ingest-events/events-aggregator.js';
import {
  EventMapper,
  eventMapperBuilder
} from '@modules/events/application/ingest-events/event-mapper.js';
import { externalEventMother } from './external-event-mother.js';
import { EventRepository } from '@modules/events/domain/event-repository.js';
import { ExternalEvent } from '@modules/events/application/ingest-events/external-event.js';
import { mock, MockProxy } from 'jest-mock-extended';
import { when } from 'jest-when';
import { Logger } from '@shared/infrastructure/logger/logger.js';

describe('ingestEvents', () => {
  let aggregator: MockProxy<EventsAggregator>;
  let mapper: EventMapper;
  let eventRepository: MockProxy<EventRepository>;
  let logger: Logger;
  let ingestEvents: IngestEventsUseCase;

  beforeEach(() => {
    mapper = eventMapperBuilder({
      generate: () => 'fixed-id'
    });

    aggregator = mock<EventsAggregator>();
    eventRepository = mock<EventRepository>();
    logger = mock<Logger>();

    ingestEvents = ingestEventsBuilder({
      aggregator,
      mapper,
      eventRepository,
      logger
    });
  });

  it('should fetch, map and save events', async () => {
    const externalEvents: ExternalEvent[] = [
      externalEventMother.with({ externalId: '1', provider: 'p1' }),
      externalEventMother.with({ externalId: '2', provider: 'p1' })
    ];

    when(aggregator.getEvents).mockResolvedValue(externalEvents);
    await ingestEvents();

    expect(aggregator.getEvents).toHaveBeenCalled();
    expect(eventRepository.save).toHaveBeenCalledTimes(1);
    expect(eventRepository.save).toHaveBeenCalledWith([
      expect.objectContaining({ source: { externalId: '1', provider: 'p1' } }),
      expect.objectContaining({ source: { externalId: '2', provider: 'p1' } })
    ]);
  });

  it('should skip invalid events and continue processing', async () => {
    const externalEvents: ExternalEvent[] = [
      externalEventMother.with({ externalId: '1', provider: 'p1' }),
      externalEventMother.with({ externalId: '2', provider: 'p1', title: '' }),
      externalEventMother.with({ externalId: '3', provider: 'p1' })
    ];

    when(aggregator.getEvents).mockResolvedValue(externalEvents);
    await ingestEvents();

    expect(aggregator.getEvents).toHaveBeenCalled();
    expect(eventRepository.save).toHaveBeenCalledTimes(1);
    expect(eventRepository.save).toHaveBeenCalledWith([
      expect.objectContaining({ source: { externalId: '1', provider: 'p1' } }),
      expect.objectContaining({ source: { externalId: '3', provider: 'p1' } })
    ]);
  });
});
