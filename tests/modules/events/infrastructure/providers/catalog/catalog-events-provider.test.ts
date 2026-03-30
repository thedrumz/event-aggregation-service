import { mock } from 'jest-mock-extended';
import { HttpClient } from '@shared/infrastructure/http/http-client.js';
import { Logger } from '@shared/infrastructure/logger/logger.js';
import { catalogEventsProviderBuilder } from '@modules/events/infrastructure/providers/catalog/catalog-events-provider.js';

describe('catalogEventsProvider', () => {
  const baseUrl = 'https://catalog.example';
  let logger: Logger;

  beforeEach(() => {
    logger = mock<Logger>();
  });

  it('maps events from xml response', async () => {
    const xmlResponse = `
      <planList>
        <output>
          <base_plan>
            <base_plan_id>1</base_plan_id>
            <sell_mode>online</sell_mode>
            <title>Test Event</title>
            <plan>
              <plan_id>p1</plan_id>
              <plan_start_date>2024-01-01T10:00:00</plan_start_date>
              <plan_end_date>2024-01-01T12:00:00</plan_end_date>
              <zone>
                <zone_id>z1</zone_id>
                <capacity>10</capacity>
                <price>20</price>
                <name>A</name>
                <numbered>true</numbered>
              </zone>
            </plan>
          </base_plan>
        </output>
      </planList>
    `;

    const httpClient: HttpClient = jest.fn().mockResolvedValue({
      ok: true,
      text: async () => xmlResponse
    });

    const provider = catalogEventsProviderBuilder({
      config: { baseUrl, httpClient },
      logger
    });

    const result = await provider.fetchEvents();

    expect(result).toHaveLength(1);
    expect(result[0].externalId).toBe('1_p1');
    expect(result[0].title).toBe('Test Event');
    expect(result[0].price).toEqual({
      min: 20,
      max: 20
    });
  });

  it('returns multiple events when multiple plans exist', async () => {
    const xmlResponse = `
      <planList>
        <output>
          <base_plan>
            <base_plan_id>1</base_plan_id>
            <sell_mode>online</sell_mode>
            <title>Test Event</title>
            <plan>
              <plan_id>p1</plan_id>
              <plan_start_date>2024-01-01T10:00:00</plan_start_date>
              <zone>
                <zone_id>z1</zone_id>
                <capacity>10</capacity>
                <price>10</price>
                <name>A</name>
                <numbered>true</numbered>
              </zone>
            </plan>
            <plan>
              <plan_id>p2</plan_id>
              <plan_start_date>2024-01-01T11:00:00</plan_start_date>
              <zone>
                <zone_id>z2</zone_id>
                <capacity>10</capacity>
                <price>30</price>
                <name>B</name>
                <numbered>true</numbered>
              </zone>
            </plan>
          </base_plan>
        </output>
      </planList>
    `;

    const httpClient: HttpClient = jest.fn().mockResolvedValue({
      ok: true,
      text: async () => xmlResponse
    });

    const provider = catalogEventsProviderBuilder({
      config: {
        baseUrl,
        httpClient
      },
      logger
    });

    const result = await provider.fetchEvents();

    expect(result).toHaveLength(2);
    expect(result.map((e) => e.externalId)).toEqual(['1_p1', '1_p2']);
  });

  it('filters out events with sell_mode different from online', async () => {
    const xmlResponse = `
      <planList>
        <output>
          <base_plan>
            <base_plan_id>1</base_plan_id>
            <sell_mode>offline</sell_mode>
            <title>Test Event</title>
            <plan>
              <plan_id>p1</plan_id>
              <plan_start_date>2024-01-01T10:00:00</plan_start_date>
              <zone>
                <zone_id>z1</zone_id>
                <capacity>10</capacity>
                <price>20</price>
                <name>A</name>
                <numbered>true</numbered>
              </zone>
            </plan>
          </base_plan>
        </output>
      </planList>
    `;

    const httpClient: HttpClient = jest.fn().mockResolvedValue({
      ok: true,
      text: async () => xmlResponse
    });

    const provider = catalogEventsProviderBuilder({
      config: { baseUrl, httpClient },
      logger
    });

    const result = await provider.fetchEvents();

    expect(result).toHaveLength(0);
  });
});
