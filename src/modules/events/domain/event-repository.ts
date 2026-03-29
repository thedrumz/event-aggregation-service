import { Nullable } from '@shared/utils/nullable.js';
import { Event } from './event/event.js';

export interface EventRepository {
  save(events: Event[]): Promise<void>;
  findBySource(params: {
    provider: string;
    externalId: string;
  }): Promise<Nullable<Event>>;
}
