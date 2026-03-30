import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';
import { isBefore, isDate } from '@shared/utils/date.js';
import { isNil } from '@shared/utils/type-checkers.js';

export interface SearchParams {
  startsAt?: Date;
  endsAt?: Date;
}

export function createSearchParams({
  startsAt,
  endsAt
}: {
  startsAt?: Date;
  endsAt?: Date;
}): SearchParams {
  if (isNil(startsAt) && isNil(endsAt)) {
    return {};
  }

  assertValidStartsAt(startsAt);
  assertValidEndsAt(endsAt);
  assertValidTimeRange(startsAt, endsAt);

  return {
    startsAt,
    endsAt
  };
}

function assertValidStartsAt(startsAt?: Date): void {
  if (!isNil(startsAt) && !isDate(startsAt)) {
    throw new FieldValidationError('Starts at is not a valid date');
  }
}

function assertValidEndsAt(endsAt?: Date): void {
  if (!isNil(endsAt) && !isDate(endsAt)) {
    throw new FieldValidationError('Ends at is not a valid date');
  }
}

function assertValidTimeRange(startsAt?: Date, endsAt?: Date): void {
  if (!isNil(endsAt) && !isNil(startsAt) && isBefore(endsAt, startsAt)) {
    throw new FieldValidationError('Ends at must be after starts at');
  }
}
