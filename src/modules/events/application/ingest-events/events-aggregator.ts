import { EventProvider } from './event-provider.js';
import { ExternalEvent } from './external-event.js';

export interface EventsAggregator {
  getEvents: () => Promise<ExternalEvent[]>;
}

export function eventsAggregatorBuilder(providers: EventProvider[]) {
  return {
    async getEvents(): Promise<ExternalEvent[]> {
      const results = await Promise.allSettled(
        providers.map((provider) => provider.fetchEvents())
      );

      const events: ExternalEvent[] = [];

      results.forEach((result) => {
        if (result.status === 'fulfilled') {
          events.push(...result.value);
        } else {
          console.error(
            'Events aggregator: Event provider failed while fetching events',
            {
              error: result.reason?.message ?? result.reason
            }
          );
        }
      });

      return events;
    }
  };
}
