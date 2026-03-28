import { ExternalEvent } from './external-event.js';
import { createEvent } from '@modules/events/domain/event/event.js';
import { IdGenerator } from './id-generator.js';
import { Event } from '@modules/events/domain/event/event.js';

export interface EventMapper {
  fromDTO(event: ExternalEvent): Event;
}

export function eventMapperBuilder(idGenerator: IdGenerator) {
  return {
    fromDTO(event: ExternalEvent): Event {
      return createEvent({
        id: idGenerator.generate(),
        title: event.title,
        source: {
          provider: event.provider,
          externalId: event.externalId
        },
        time: {
          startAt: event.startAt,
          endAt: event.endAt
        },
        price: {
          min: event.price.min,
          max: event.price.max
        }
      });
    }
  };
}
