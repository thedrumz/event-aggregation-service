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

  assertValidStartAt(startsAt);
  assertValidEndAt(endsAt);
  assertValidTimeRange(startsAt, endsAt);

  return {
    startsAt,
    endsAt
  };
}

function assertValidStartAt(startAt?: Date): void {
  if (!isNil(startAt) && !isDate(startAt)) {
    throw new FieldValidationError('Start at is not a valid date');
  }
}

function assertValidEndAt(endAt?: Date): void {
  if (!isNil(endAt) && !isDate(endAt)) {
    throw new FieldValidationError('End at is not a valid date');
  }
}

function assertValidTimeRange(startAt?: Date, endAt?: Date): void {
  if (!isNil(endAt) && !isNil(startAt) && isBefore(endAt, startAt)) {
    throw new FieldValidationError('End at must be after start at');
  }
}
