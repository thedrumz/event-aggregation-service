import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';
import { Nullable } from '@shared/utils/nullable.js';
import { isNil } from '@shared/utils/type-checkers.js';
import { isBefore, isDate } from '@shared/utils/date.js';

export interface EventTime {
  startAt: Date;
  endAt: Nullable<Date>;
}

export interface EventTimeCreateParams {
  startAt: Date;
  endAt: Nullable<Date>;
}

export function createEventTime(params: EventTimeCreateParams): EventTime {
  const { startAt, endAt } = params;

  assertValidStartAt(startAt);
  assertValidEndAt(endAt);
  assertValidTimeRange(startAt, endAt);

  return {
    startAt,
    endAt
  };
}

function assertValidStartAt(startAt: Date): void {
  if (!isDate(startAt)) {
    throw new FieldValidationError('Start at is not a valid date');
  }
}

function assertValidEndAt(endAt: Nullable<Date>): void {
  if (!isNil(endAt) && !isDate(endAt)) {
    throw new FieldValidationError('End at is not a valid date');
  }
}

function assertValidTimeRange(startAt: Date, endAt: Nullable<Date>): void {
  if (!isNil(endAt) && isBefore(endAt, startAt)) {
    throw new FieldValidationError('End at must be after start at');
  }
}
