import { Nullable } from '@shared/utils/nullable.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';
import { isNil } from '@shared/utils/type-checkers.js';

export interface PriceRange {
  min: Nullable<number>;
  max: Nullable<number>;
}

export interface PriceRangeCreateParams {
  min: Nullable<number>;
  max: Nullable<number>;
}

export function createPriceRange(params: PriceRangeCreateParams): PriceRange {
  const { min, max } = params;

  assertValidMinPrice(min);
  assertValidMaxPrice(max);
  assertValidPriceRange(min, max);

  return {
    min,
    max
  };
}

function assertValidMinPrice(min: Nullable<number>): void {
  if (!isNil(min) && min <= 0) {
    throw new FieldValidationError('Min price must be greater than 0');
  }
}

function assertValidMaxPrice(max: Nullable<number>): void {
  if (!isNil(max) && max <= 0) {
    throw new FieldValidationError('Max price must be greater than 0');
  }
}

function assertValidPriceRange(
  min: Nullable<number>,
  max: Nullable<number>
): void {
  if (!isNil(min) && !isNil(max) && min > max) {
    throw new FieldValidationError('Min price must be less than max price');
  }
}
