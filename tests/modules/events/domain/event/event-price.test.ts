import { createPriceRange } from '@modules/events/domain/event/event-price.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';

describe('createPriceRange', () => {
  const invalidCases = [
    { case: 'min is less than or equal to 0', min: 0, max: 10 },
    { case: 'min is negative', min: -5, max: 10 },
    { case: 'max is less than or equal to 0', min: 10, max: 0 },
    { case: 'max is negative', min: 10, max: -5 },
    { case: 'min is greater than max', min: 20, max: 10 }
  ];

  it.each(invalidCases)(
    'should throw FieldValidationError when $case',
    ({ min, max }) => {
      expect(() => createPriceRange({ min, max })).toThrow(
        FieldValidationError
      );
    }
  );

  it('should allow empty price range', () => {
    const result = createPriceRange({ min: null, max: null });

    expect(result).toEqual({ min: null, max: null });
  });

  it('should allow only min price', () => {
    const result = createPriceRange({ min: 10, max: null });

    expect(result.min).toBe(10);
    expect(result.max).toBeNull();
  });

  it('should allow only max price', () => {
    const result = createPriceRange({ min: null, max: 20 });

    expect(result.min).toBeNull();
    expect(result.max).toBe(20);
  });

  it('should allow valid min and max', () => {
    const result = createPriceRange({ min: 10, max: 20 });

    expect(result).toEqual({ min: 10, max: 20 });
  });
});
