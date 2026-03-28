import { createEventId } from '@modules/events/domain/event/event-id.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';

describe('createEventId', () => {
  it('should throw FieldValidationError if id is empty', () => {
    expect(() => createEventId('')).toThrow(FieldValidationError);
  });

  it('should throw FieldValidationError if id is blank', () => {
    expect(() => createEventId('   ')).toThrow(FieldValidationError);
  });

  it('should create an EventId from a valid string', () => {
    const result = createEventId('123');

    expect(result).toBe('123');
  });

  it('should trim the id before returning it', () => {
    const result = createEventId('  abc  ');

    expect(result).toBe('abc');
  });
});
