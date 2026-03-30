import { retry } from '@shared/utils/retry.js';
import { HttpError } from '@shared/infrastructure/http/http-error.js';
import { EventProvider } from '@modules/events/application/ingest-events/event-provider.js';

export function withRetryEventsProvider(
  provider: EventProvider
): EventProvider {
  return {
    async fetchEvents() {
      return retry(() => provider.fetchEvents(), {
        maxAttempts: 3,

        shouldRetry: (error) => {
          if (error instanceof HttpError) {
            return error.isServerError() || error.isNetworkError();
          }

          return true;
        }
      });
    }
  };
}
