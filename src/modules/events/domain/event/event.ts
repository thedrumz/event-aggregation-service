import { createEventId, EventId } from './event-id.js';
import {
  createPriceRange,
  PriceRange,
  PriceRangeCreateParams
} from './event-price.js';
import {
  createEventSource,
  EventSource,
  EventSourceCreateParams
} from './event-source.js';
import {
  createEventTime,
  EventTime,
  EventTimeCreateParams
} from './event-time.js';
import { createEventTitle, EventTitle } from './event-title.js';

export interface Event {
  id: EventId;
  source: EventSource;
  title: EventTitle;
  time: EventTime;
  price: PriceRange;
}

export interface EventCreateParams {
  id: string;
  source: EventSourceCreateParams;
  title: string;
  time: EventTimeCreateParams;
  price: PriceRangeCreateParams;
}

export function createEvent(params: EventCreateParams): Event {
  return {
    id: createEventId(params.id),
    source: createEventSource(params.source),
    title: createEventTitle(params.title),
    time: createEventTime(params.time),
    price: createPriceRange(params.price)
  };
}
