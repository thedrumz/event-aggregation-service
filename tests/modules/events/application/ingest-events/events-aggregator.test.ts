import { eventsAggregatorBuilder } from '@modules/events/application/ingest-events/events-aggregator.js';
import { EventProvider } from '@modules/events/application/ingest-events/event-provider.js';
import { externalEventMother } from './external-event-mother.js';

describe('eventsAggregator', () => {
  it('should aggregate events from multiple providers', async () => {
    const provider1: EventProvider = {
      name: 'provider1',
      fetchEvents: async () => [
        externalEventMother.withoutPrice({ externalId: '1' })
      ]
    };

    const provider2: EventProvider = {
      name: 'provider2',
      fetchEvents: async () => [
        externalEventMother.with({
          externalId: '1',
          price: { min: 10, max: 20 }
        }),
        externalEventMother.withoutPrice({
          externalId: '2'
        })
      ]
    };

    const aggregator = eventsAggregatorBuilder([provider1, provider2]);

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
    const aggregator = eventsAggregatorBuilder([]);

    const result = await aggregator.getEvents();

    expect(result).toEqual([]);
  });
});
