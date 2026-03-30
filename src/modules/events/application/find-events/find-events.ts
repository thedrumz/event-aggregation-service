import { Event } from '@modules/events/domain/event/event.js';
import { UseCase } from '@modules/shared/application/use-case.js';
import { EventRepository } from '@modules/events/domain/event-repository.js';
import { createSearchParams } from '@modules/events/domain/search-params/search-params.js';

export interface FindEventsRequest {
  startsAt?: Date;
  endsAt?: Date;
}

export type FindEventsUseCase = UseCase<FindEventsRequest, Event[]>;

export function findEventsBuilder({
  repository
}: {
  repository: EventRepository;
}): FindEventsUseCase {
  return async function findEventsUseCase(
    request: FindEventsRequest
  ): Promise<Event[]> {
    return repository.findAll(createSearchParams(request));
  };
}
