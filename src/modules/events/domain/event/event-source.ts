import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';
import { Branded } from '@modules/shared/domain/branded-type.js';

export type ExternalId = Branded<string, 'ExternalId'>;

export interface EventSource {
  provider: string;
  externalId: ExternalId;
  metadata?: Record<string, unknown>;
}

export interface EventSourceCreateParams {
  provider: string;
  externalId: string;
  metadata?: Record<string, unknown>;
}

export function createEventSource(
  params: EventSourceCreateParams
): EventSource {
  const { provider, externalId, metadata } = params;

  assertValidProvider(provider);
  assertValidExternalId(externalId);

  return {
    provider,
    externalId: externalId as ExternalId,
    metadata
  };
}

function assertValidProvider(provider: string): void {
  if (provider.trim().length === 0) {
    throw new FieldValidationError('Provider is required');
  }
}

function assertValidExternalId(externalId: string): void {
  if (externalId.trim().length === 0) {
    throw new FieldValidationError('External ID is required');
  }
}
