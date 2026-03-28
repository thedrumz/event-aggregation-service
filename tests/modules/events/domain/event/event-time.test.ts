import { createEventTime } from '@modules/events/domain/event/event-time.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';

describe('createEventTime', () => {
  const validStart = new Date('2024-01-01T10:00:00Z');
  const invalidDate = new Date(NaN);

  const invalidCases = [
    {
      case: 'startAt is invalid date',
      startAt: invalidDate,
      endAt: null
    },
    {
      case: 'endAt is invalid date',
      startAt: validStart,
      endAt: invalidDate
    },
    {
      case: 'endAt is before startAt',
      startAt: validStart,
      endAt: new Date('2024-01-01T08:00:00Z')
    }
  ];

  it.each(invalidCases)(
    'should throw FieldValidationError when $case',
    ({ startAt, endAt }) => {
      expect(() => createEventTime({ startAt, endAt })).toThrow(
        FieldValidationError
      );
    }
  );

  it('should create event time with null endAt', () => {
    const startAt = new Date('2024-01-01T10:00:00Z');

    const result = createEventTime({ startAt, endAt: null });

    expect(result.startAt).toEqual(startAt);
    expect(result.endAt).toBeNull();
  });

  it('should create event time with valid range', () => {
    const startAt = new Date('2024-01-01T10:00:00Z');
    const endAt = new Date('2024-01-01T12:00:00Z');

    const result = createEventTime({ startAt, endAt });

    expect(result.startAt).toEqual(startAt);
    expect(result.endAt).toEqual(endAt);
  });

  it('should allow startAt equal to endAt (instant event)', () => {
    const result = createEventTime({ startAt: validStart, endAt: validStart });

    expect(result.startAt).toEqual(validStart);
    expect(result.endAt).toEqual(validStart);
  });
});
