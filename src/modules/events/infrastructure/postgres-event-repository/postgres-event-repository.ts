import { EventRepository } from '@modules/events/domain/event-repository.js';
import { Event } from '@modules/events/domain/event/event.js';
import { DbClient } from '@shared/infrastructure/db/db-client.js';
import { EventDTO, fromDTO } from './dto.js';
import { isNil } from '@shared/utils/type-checkers.js';
import { Nullable } from '@shared/utils/nullable.js';
import { SearchParams } from '@modules/events/domain/search-params/search-params.js';
import { chunk } from '@shared/utils/chunk.js';

const SAVE_BATCH_SIZE = 1000;

export function postgresEventRepositoryBuilder(
  client: DbClient
): EventRepository {
  return {
    async save(events: Event[]): Promise<void> {
      if (events.length === 0) return;

      for (const batch of chunk(events, SAVE_BATCH_SIZE)) {
        await saveBatch(client, batch);
      }
    },

    async findBySource(params: {
      provider: string;
      externalId: string;
    }): Promise<Nullable<Event>> {
      const [event] = await client.query<EventDTO>({
        sql: 'SELECT * FROM events WHERE provider = $1 AND external_id = $2',
        values: [params.provider, params.externalId]
      });

      if (isNil(event)) {
        return null;
      }

      return fromDTO(event);
    },

    async findAll(params: SearchParams): Promise<Event[]> {
      const { startsAt, endsAt } = params;

      const rows = await client.query<EventDTO>({
        sql: `
          SELECT * FROM events
          WHERE
            ($1::timestamptz IS NULL OR start_at >= $1)
          AND
            ($2::timestamptz IS NULL OR COALESCE(end_at, start_at) <= $2)
          ORDER BY start_at ASC
        `,
        values: [startsAt ?? null, endsAt ?? null]
      });

      return rows.map(fromDTO);
    }
  };
}

async function saveBatch(client: DbClient, events: Event[]): Promise<void> {
  const values: unknown[] = [];
  const placeholders: string[] = [];

  events.forEach((event, index) => {
    const i = index * 8;

    placeholders.push(
      `($${i + 1}, $${i + 2}, $${i + 3}, $${i + 4}, $${i + 5}, $${i + 6}, $${i + 7}, $${i + 8})`
    );

    values.push(
      event.id,
      event.source.provider,
      event.source.externalId,
      event.title,
      event.time.startAt,
      event.time.endAt,
      event.price.min,
      event.price.max
    );
  });

  const query = `
    INSERT INTO events (
      id,
      provider,
      external_id,
      title,
      start_at,
      end_at,
      min_price,
      max_price
    )
    VALUES ${placeholders.join(',')}
    ON CONFLICT (provider, external_id)
    DO UPDATE SET
      title = EXCLUDED.title,
      start_at = EXCLUDED.start_at,
      end_at = EXCLUDED.end_at,
      min_price = EXCLUDED.min_price,
      max_price = EXCLUDED.max_price
  `;

  await client.query({ sql: query, values });
}
