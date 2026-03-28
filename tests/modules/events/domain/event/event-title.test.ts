import { createEventTitle } from '@modules/events/domain/event/event-title.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';

describe('createEventTitle', () => {
  const invalidCases = [
    { case: 'empty', value: '' },
    { case: 'blank', value: '   ' },
    { case: 'too long', value: 'a'.repeat(256) }
  ];

  it.each(invalidCases)(
    'should throw FieldValidationError when $case',
    ({ value }) => {
      expect(() => createEventTitle(value)).toThrow(FieldValidationError);
    }
  );

  it('should create a valid event title', () => {
    const validTitle = 'My Event Title';

    const result = createEventTitle(validTitle);

    expect(result).toBe(validTitle);
  });

  it('should trim the title before returning it', () => {
    const result = createEventTitle('  My Event Title  ');

    expect(result).toBe('My Event Title');
  });

  it('should allow title with max length', () => {
    const maxLengthTitle = 'a'.repeat(255);

    const result = createEventTitle(maxLengthTitle);

    expect(result).toBe(maxLengthTitle);
  });
});
