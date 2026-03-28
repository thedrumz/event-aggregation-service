import { Branded } from '@modules/shared/domain/branded-type.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';

export type EventTitle = Branded<string, 'EventTitle'>;

const MAX_TITLE_LENGTH = 255;

export function createEventTitle(value: string): EventTitle {
  const trimmed = value.trim();

  if (trimmed.length === 0) {
    throw new FieldValidationError('Event title must not be empty');
  }

  if (trimmed.length > MAX_TITLE_LENGTH) {
    throw new FieldValidationError(
      `Event title must be less than ${MAX_TITLE_LENGTH} characters`
    );
  }

  return trimmed as EventTitle;
}
