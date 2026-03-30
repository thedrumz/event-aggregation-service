import { env } from '@config/env.js';
import { httpClient } from '@shared/infrastructure/http/index.js';
import { catalogEventsProviderBuilder } from './catalog-events-provider.js';
import { withRetryEventsProvider } from './with-retry-catalog-events-provider.js';
import { logger } from '@shared/infrastructure/logger/index.js';

export const catalogEventsProvider = withRetryEventsProvider(
  catalogEventsProviderBuilder({
    config: {
      baseUrl: env.CATALOG_API_URL,
      httpClient
    },
    logger: logger
  })
);
