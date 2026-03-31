import { closeDb, dbClient } from '@config/db/index.js';
import { eventRepository } from '@modules/events/infrastructure/postgres-event-repository/index.js';
import { eventMother } from '../../domain/event/event-mother.js';

describe('postgresEventRepository', () => {
  const events = [
    eventMother.with({
      time: {
        startAt: new Date('2026-01-01T00:00:00Z'),
        endAt: new Date('2026-01-02T00:00:00Z')
      }
    }),
    eventMother.with({
      time: {
        startAt: new Date('2026-01-02T12:00:00Z'),
        endAt: null
      }
    }),
    eventMother.with({
      time: {
        startAt: new Date('2026-01-02T13:00:00Z'),
        endAt: new Date('2026-01-03T11:00:00Z')
      }
    }),
    eventMother.with({
      time: {
        startAt: new Date('2026-01-03T10:00:00Z'),
        endAt: new Date('2026-01-03T12:00:00Z')
      }
    })
  ];

  beforeEach(async () => {
    await dbClient.query({ sql: 'TRUNCATE TABLE events' });

    await eventRepository.save(events);
  });

  afterAll(async () => {
    await closeDb();
  });

  it('finds an event by source after it is saved', async () => {
    const eventToFind = events[0];
    const result = await eventRepository.findBySource({
      provider: eventToFind.source.provider,
      externalId: eventToFind.source.externalId
    });

    expect(result).not.toBeNull();
    expect(result!.id).toBe(eventToFind.id);
    expect(result!.title).toBe(eventToFind.title);
    expect(result!.source.provider).toBe(eventToFind.source.provider);
    expect(result!.source.externalId).toBe(eventToFind.source.externalId);
  });

  it('updates an existing event when saving with same source', async () => {
    const eventToUpdate = events[0];

    const updated = eventMother.with({
      id: eventToUpdate.id,
      source: eventToUpdate.source,
      title: 'Updated title',
      price: { min: 1, max: 2 },
      time: eventToUpdate.time
    });

    await eventRepository.save([updated]);

    const result = await eventRepository.findBySource({
      provider: eventToUpdate.source.provider,
      externalId: eventToUpdate.source.externalId
    });

    expect(result).not.toBeNull();
    expect(result!.title).toBe('Updated title');
    expect(result!.price.min).toBe(1);
    expect(result!.price.max).toBe(2);
  });

  it('returns all events when no filters are provided', async () => {
    const result = await eventRepository.findAll({});

    expect(result.length).toBe(4);
    expect(result[0].id).toBe(events[0].id);
    expect(result[1].id).toBe(events[1].id);
    expect(result[2].id).toBe(events[2].id);
    expect(result[3].id).toBe(events[3].id);
  });

  it('filters events by date range', async () => {
    const result = await eventRepository.findAll({
      startsAt: new Date('2026-01-02T12:00:00Z'),
      endsAt: new Date('2026-01-03T11:00:00Z')
    });

    expect(result.length).toBe(2);
    expect(result[0].id).toBe(events[1].id);
    expect(result[1].id).toBe(events[2].id);
  });

  it('filters events by startsAt only', async () => {
    const result = await eventRepository.findAll({
      startsAt: new Date('2026-01-02T12:00:00Z')
    });

    expect(result.length).toBe(3);
    expect(result[0].id).toBe(events[1].id);
    expect(result[1].id).toBe(events[2].id);
    expect(result[2].id).toBe(events[3].id);
  });

  it('filters events by endsAt only', async () => {
    const result = await eventRepository.findAll({
      endsAt: new Date('2026-01-02T00:00:00Z')
    });

    expect(result.length).toBe(1);
    expect(result[0].id).toBe(events[0].id);
  });

  it('excludes events with null endAt when start is after endsAt', async () => {
    const result = await eventRepository.findAll({
      endsAt: new Date('2026-01-01T00:00:00Z')
    });

    expect(result.length).toBe(0);
  });
});
