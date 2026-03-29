import { Nullable } from '@shared/utils/nullable.js';
import { Event } from '@modules/events/domain/event/event.js';
import { createEventId } from '@modules/events/domain/event/event-id.js';
import { createEventSource } from '@modules/events/domain/event/event-source.js';
import { createEventTitle } from '@modules/events/domain/event/event-title.js';
import { createEventTime } from '@modules/events/domain/event/event-time.js';
import { createPriceRange } from '@modules/events/domain/event/event-price.js';

export interface EventDTO {
  id: string;
  provider: string;
  external_id: string;
  title: string;
  start_at: Date;
  end_at: Nullable<Date>;
  min_price: Nullable<number>;
  max_price: Nullable<number>;
}

export function fromDTO(dto: EventDTO): Event {
  return {
    id: createEventId(dto.id),
    source: createEventSource({
      provider: dto.provider,
      externalId: dto.external_id
    }),
    title: createEventTitle(dto.title),
    time: createEventTime({
      startAt: dto.start_at,
      endAt: dto.end_at
    }),
    price: createPriceRange({
      min: dto.min_price,
      max: dto.max_price
    })
  };
}
