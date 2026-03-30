import { Nullable } from '@shared/utils/nullable.js';
import { Event } from './event/event.js';
import { SearchParams } from './search-params/search-params.js';

export interface EventRepository {
  save(events: Event[]): Promise<void>;
  findBySource(params: {
    provider: string;
    externalId: string;
  }): Promise<Nullable<Event>>;
  findAll(params: SearchParams): Promise<Event[]>;
}
