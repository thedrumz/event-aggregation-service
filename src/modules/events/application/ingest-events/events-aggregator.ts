import { EventProvider } from './event-provider.js';
import { ExternalEvent } from './external-event.js';

export interface EventsAggregator {
  getEvents: () => Promise<ExternalEvent[]>;
}

export function eventsAggregatorBuilder(providers: EventProvider[]) {
  return {
    async getEvents(): Promise<ExternalEvent[]> {
      const results = await Promise.all(
        providers.map(async (provider) => {
          const events = await provider.fetchEvents();

          return events.map((event) => ({
            ...event,
            provider: provider.name
          }));
        })
      );

      return results.flat();
    }
  };
}
