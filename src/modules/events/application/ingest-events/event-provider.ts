import { ExternalEvent } from './external-event.js';

export interface EventProvider {
  name: string;
  fetchEvents: () => Promise<Omit<ExternalEvent, 'provider'>[]>;
}
