import { ExternalEvent } from './external-event.js';

export interface EventProvider {
  fetchEvents: () => Promise<ExternalEvent[]>;
}
