import { createSearchParams } from '@modules/events/domain/search-params/search-params.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';

describe('createSearchParams', () => {
  it('should throw FieldValidationError when startsAt is invalid', () => {
    expect(() => createSearchParams({ startsAt: new Date('invalid') })).toThrow(
      FieldValidationError
    );
  });

  it('should throw FieldValidationError when endsAt is invalid', () => {
    expect(() => createSearchParams({ endsAt: new Date('invalid') })).toThrow(
      FieldValidationError
    );
  });

  it('should throw FieldValidationError when end is before start', () => {
    const startsAt = new Date('2024-01-02');
    const endsAt = new Date('2024-01-01');

    expect(() => createSearchParams({ startsAt, endsAt })).toThrow(
      FieldValidationError
    );
  });

  it('should return empty object when no params are provided', () => {
    const result = createSearchParams({});

    expect(result).toEqual({});
  });

  it('should return params when both dates are valid', () => {
    const startsAt = new Date('2024-01-01');
    const endsAt = new Date('2024-01-02');

    const result = createSearchParams({ startsAt, endsAt });

    expect(result).toEqual({ startsAt, endsAt });
  });

  it('should return params when only startsAt is provided', () => {
    const startsAt = new Date('2024-01-01');

    const result = createSearchParams({ startsAt });

    expect(result).toEqual({ startsAt });
  });

  it('should return params when only endsAt is provided', () => {
    const endsAt = new Date('2024-01-02');

    const result = createSearchParams({ endsAt });

    expect(result).toEqual({ endsAt });
  });
});
