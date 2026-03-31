import { Event } from '@modules/events/domain/event/event.js';
import { Nullable } from '@shared/utils/nullable.js';
import { isNil } from '@shared/utils/type-checkers.js';

export interface EventDTO {
  id: string;
  title: string;
  start_date: string;
  start_time: Nullable<string>;
  end_date: Nullable<string>;
  end_time: Nullable<string>;
  min_price: Nullable<number>;
  max_price: Nullable<number>;
}

export function toDTO(event: Event): EventDTO {
  function parseDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  function parseTime(date: Date): string {
    return date.toISOString().split('T')[1].slice(0, 8);
  }

  return {
    id: event.id,
    title: event.title,
    start_date: parseDate(event.time.startAt),
    start_time: parseTime(event.time.startAt),
    end_date: isNil(event.time.endAt) ? null : parseDate(event.time.endAt),
    end_time: isNil(event.time.endAt) ? null : parseTime(event.time.endAt),
    min_price: event.price.min,
    max_price: event.price.max
  };
}
