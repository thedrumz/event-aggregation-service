import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';
import { Branded } from '@modules/shared/domain/branded-type.js';

export type EventId = Branded<string, 'EventId'>;

export function createEventId(id: string): EventId {
  const trimmed = id.trim();

  if (trimmed.length === 0) {
    throw new FieldValidationError('Event ID must not be empty');
  }

  return trimmed as EventId;
}
