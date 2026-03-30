import { env } from '@config/env.js';
import { httpClient } from '@shared/infrastructure/http/index.js';
import { catalogEventsProviderBuilder } from './catalog-events-provider.js';
import { withRetryEventsProvider } from './with-retry-catalog-events-provider.js';

export const catalogEventsProvider = withRetryEventsProvider(
  catalogEventsProviderBuilder({
    baseUrl: env.CATALOG_API_URL,
    httpClient
  })
);
