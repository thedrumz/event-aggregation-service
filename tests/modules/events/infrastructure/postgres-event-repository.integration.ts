import { closeDb, dbClient } from '@config/db/index.js';
import { eventRepository } from '@modules/events/infrastructure/postgres-event-repository/index.js';
import { Event } from '@modules/events/domain/event/event.js';
import { eventMother } from '../domain/event/event-mother.js';

describe('postgresEventRepository', () => {
  let baseEvent: Event;

  beforeEach(async () => {
    await dbClient.query({ sql: 'TRUNCATE TABLE events' });

    baseEvent = eventMother.random();
    await eventRepository.save([baseEvent]);
  });

  afterAll(async () => {
    await closeDb();
  });

  it('finds an event by source after it is saved', async () => {
    const result = await eventRepository.findBySource({
      provider: baseEvent.source.provider,
      externalId: baseEvent.source.externalId
    });

    expect(result).not.toBeNull();
    expect(result!.id).toBe(baseEvent.id);
    expect(result!.title).toBe(baseEvent.title);
    expect(result!.source.provider).toBe(baseEvent.source.provider);
    expect(result!.source.externalId).toBe(baseEvent.source.externalId);
  });

  it('updates an existing event when saving with same source', async () => {
    const updated = eventMother.with({
      id: baseEvent.id,
      source: baseEvent.source,
      title: 'Updated title',
      price: { min: 1, max: 2 },
      time: baseEvent.time
    });

    await eventRepository.save([updated]);

    const result = await eventRepository.findBySource({
      provider: baseEvent.source.provider,
      externalId: baseEvent.source.externalId
    });

    expect(result).not.toBeNull();
    expect(result!.title).toBe('Updated title');
    expect(result!.price.min).toBe(1);
    expect(result!.price.max).toBe(2);
  });
});
