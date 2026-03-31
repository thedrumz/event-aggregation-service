import { mock, MockProxy } from 'jest-mock-extended';
import { when } from 'jest-when';
import {
  findEventsBuilder,
  FindEventsUseCase
} from '@modules/events/application/find-events/find-events.js';
import { EventRepository } from '@modules/events/domain/event-repository.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';
import { eventMother } from '../../domain/event/event-mother.js';

describe('findEvents', () => {
  let findEvents: FindEventsUseCase;
  let eventRepository: MockProxy<EventRepository>;

  const searchParams = {
    startsAt: new Date('2024-01-01'),
    endsAt: new Date('2024-01-02')
  };

  const events = [
    eventMother.with({
      time: {
        startAt: new Date('2024-01-01'),
        endAt: new Date('2024-01-02')
      }
    }),
    eventMother.with({
      time: {
        startAt: new Date('2024-01-01'),
        endAt: new Date('2024-01-03')
      }
    })
  ];

  beforeEach(() => {
    eventRepository = mock<EventRepository>();

    when(eventRepository.findAll)
      .calledWith(searchParams)
      .mockResolvedValue(events);

    findEvents = findEventsBuilder({ eventRepository });
  });

  it('should throw FieldValidationError when provided invalid input', async () => {
    await expect(
      async () => await findEvents({ startsAt: new Date('invalid') })
    ).rejects.toThrow(FieldValidationError);
  });

  it('should call repository with search params and return events', async () => {
    const result = await findEvents(searchParams);

    expect(result).toEqual(events);
  });
});
