import { createEventSource } from '@modules/events/domain/event/event-source.js';
import { FieldValidationError } from '@modules/shared/domain/field-validation-error.js';

describe('createEventSource', () => {
  const invalidCases = [
    {
      case: 'provider is empty',
      params: { provider: '', externalId: '12345' }
    },
    {
      case: 'provider is blank',
      params: { provider: '   ', externalId: '12345' }
    },
    {
      case: 'externalId is empty',
      params: { provider: 'catalog', externalId: '' }
    },
    {
      case: 'externalId is blank',
      params: { provider: 'catalog', externalId: '   ' }
    }
  ];

  it.each(invalidCases)(
    'should throw FieldValidationError when $case',
    ({ params }) => {
      expect(() => createEventSource(params)).toThrow(FieldValidationError);
    }
  );

  it('should create a valid event source', () => {
    const result = createEventSource({
      provider: 'catalog',
      externalId: '12345'
    });

    expect(result).toEqual({
      provider: 'catalog',
      externalId: '12345',
      metadata: undefined
    });
  });

  it('should include metadata if provided', () => {
    const metadata = { foo: 'bar' };

    const result = createEventSource({
      provider: 'catalog',
      externalId: '12345',
      metadata
    });

    expect(result.metadata).toEqual(metadata);
  });
});
