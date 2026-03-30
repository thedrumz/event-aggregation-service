import { EventProvider } from '@modules/events/application/ingest-events/event-provider.js';
import { XMLParser } from 'fast-xml-parser';
import { ExternalEvent } from '@modules/events/application/ingest-events/external-event.js';
import { fromDTO, CatalogEventDTO } from './catalog-event-mapper.js';
import { HttpClient } from '@shared/infrastructure/http/http-client.js';
import { Logger } from '@shared/infrastructure/logger/logger.js';

export interface CatalogConfig {
  baseUrl: string;
  httpClient: HttpClient;
}

export const PROVIDER_NAME = 'catalog';

export function catalogEventsProviderBuilder({
  config,
  logger
}: {
  config: CatalogConfig;
  logger: Logger;
}): EventProvider {
  async function fetchEventsXml(): Promise<string> {
    const response = await config.httpClient(`${config.baseUrl}/events`);
    return response.text();
  }

  async function parseXml(xml: string): Promise<CatalogEventDTO> {
    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: ''
    });

    return parser.parse(xml);
  }

  return {
    async fetchEvents(): Promise<ExternalEvent[]> {
      const response = await fetchEventsXml();

      const data = await parseXml(response);

      return fromDTO(data, logger);
    }
  };
}
