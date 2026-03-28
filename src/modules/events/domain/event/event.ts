import { EventId } from './event-id.js';
import { PriceRange } from './event-price.js';
import { EventSource } from './event-source.js';
import { EventTime } from './event-time.js';
import { EventTitle } from './event-title.js';

export interface Event {
  id: EventId;
  source: EventSource;
  title: EventTitle;
  time: EventTime;
  price: PriceRange;
}
