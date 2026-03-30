import { withRetryEventsProvider } from '@modules/events/infrastructure/providers/catalog/with-retry-catalog-events-provider.js';
import { HttpError } from '@shared/infrastructure/http/http-error.js';

describe('withRetryEventsProvider', () => {
  it('retries when provider fails and eventually succeeds', async () => {
    const provider = {
      fetchEvents: jest
        .fn()
        .mockRejectedValueOnce(new HttpError({ message: 'fail', status: 500 }))
        .mockRejectedValueOnce(new HttpError({ message: 'fail', status: 500 }))
        .mockResolvedValue(['event'])
    };

    const wrapped = withRetryEventsProvider(provider);

    const result = await wrapped.fetchEvents();

    expect(result).toEqual(['event']);
    expect(provider.fetchEvents).toHaveBeenCalledTimes(3);
  });

  it('does not retry on non-retryable errors', async () => {
    const error = new HttpError({ message: 'bad request', status: 400 });

    const provider = {
      fetchEvents: jest.fn().mockRejectedValue(error)
    };

    const wrapped = withRetryEventsProvider(provider);

    await expect(wrapped.fetchEvents()).rejects.toThrow(error);
    expect(provider.fetchEvents).toHaveBeenCalledTimes(1);
  });
});
