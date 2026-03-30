import { eventMapperBuilder } from '@modules/events/application/ingest-events/event-mapper.js';
import { externalEventMother } from './external-event-mother.js';

jest.mock('@shared/infrastructure/logger/index.js', () => ({
  logger: {
    info: () => {},
    warn: () => {},
    error: () => {}
  }
}));

describe('eventMapper', () => {
  it('should map external event to domain event', () => {
    const mapper = eventMapperBuilder({
      generate: () => 'event-id-1'
    });

    const externalEvent = externalEventMother.with({
      externalId: '1',
      provider: 'catalog',
      price: { min: 10, max: 20 }
    });

    const result = mapper.fromDTO(externalEvent);

    expect(result.id).toBe('event-id-1');
    expect(result.title).toBe(externalEvent.title);

    expect(result.source).toEqual({
      provider: 'catalog',
      externalId: '1'
    });

    expect(result.time).toEqual({
      startAt: externalEvent.startAt,
      endAt: externalEvent.endAt
    });

    expect(result.price).toEqual({
      min: 10,
      max: 20
    });
  });
});
