import { eventsAggregatorBuilder } from '@modules/events/application/ingest-events/events-aggregator.js';
import { EventProvider } from '@modules/events/application/ingest-events/event-provider.js';
import { externalEventMother } from './external-event-mother.js';
import { mock } from 'jest-mock-extended';
import { Logger } from '@shared/infrastructure/logger/logger.js';

describe('eventsAggregator', () => {
  let logger: Logger;

  beforeEach(() => {
    logger = mock<Logger>();
  });

  it('should aggregate events from multiple providers', async () => {
    const provider1: EventProvider = {
      fetchEvents: async () => [
        externalEventMother.withoutPrice({
          provider: 'provider1',
          externalId: '1'
        })
      ]
    };

    const provider2: EventProvider = {
      fetchEvents: async () => [
        externalEventMother.with({
          provider: 'provider2',
          externalId: '1',
          price: { min: 10, max: 20 }
        }),
        externalEventMother.withoutPrice({
          provider: 'provider2',
          externalId: '2'
        })
      ]
    };

    const aggregator = eventsAggregatorBuilder({
      providers: [provider1, provider2],
      logger
    });

    const result = await aggregator.getEvents();

    expect(result).toHaveLength(3);
    expect(result).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ externalId: '1', provider: 'provider1' }),
        expect.objectContaining({ externalId: '1', provider: 'provider2' }),
        expect.objectContaining({ externalId: '2', provider: 'provider2' })
      ])
    );
  });

  it('should return empty array when no providers', async () => {
    const aggregator = eventsAggregatorBuilder({ providers: [], logger });

    const result = await aggregator.getEvents();

    expect(result).toEqual([]);
  });

  it('should keep events from successful providers when another fails', async () => {
    const provider1: EventProvider = {
      fetchEvents: async () => [
        externalEventMother.withoutPrice({
          provider: 'provider1',
          externalId: '1'
        })
      ]
    };

    const provider2: EventProvider = {
      fetchEvents: async () => {
        throw new Error('provider down');
      }
    };

    const aggregator = eventsAggregatorBuilder({
      providers: [provider1, provider2],
      logger
    });

    const result = await aggregator.getEvents();

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(
      expect.objectContaining({ externalId: '1', provider: 'provider1' })
    );
  });
});
