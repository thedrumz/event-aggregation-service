import { Event } from './event/event.js';

export interface EventRepository {
  save(events: Event[]): Promise<void>;
}
