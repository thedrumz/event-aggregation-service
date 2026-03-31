import supertest from 'supertest';
import { StatusCodes } from 'http-status-codes';
import { port, server } from '../../../../src/apps/api/server.js';
import { closeDb, dbClient } from '@config/db/index.js';
import { eventRepository } from '@modules/events/infrastructure/postgres-event-repository/index.js';
import { eventMother } from '../../../modules/events/domain/event/event-mother.js';
import {
  errorResponseSchema,
  getEventsResponseSchema
} from '@api/routes/events/get-events.schema.js';

describe('GET /search', () => {
  const path = '/search';
  let request: supertest.Agent;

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

  beforeAll(async () => {
    await server.start();
    request = supertest(`http://localhost:${port}`);
  });

  beforeEach(async () => {
    await dbClient.query({ sql: 'TRUNCATE TABLE events CASCADE' });
    await eventRepository.save(events);
  });

  afterAll(async () => {
    await server.stop();
    await closeDb();
  });

  it('returns 200 and all events when no query params', async () => {
    const response = await request.get(path);

    expect(response.status).toBe(StatusCodes.OK);

    const parsed = getEventsResponseSchema.parse(response.body);
    expect(parsed.data.events).toHaveLength(4);
  });

  it('returns 200 and events filtered by date range', async () => {
    const response = await request.get(path).query({
      starts_at: '2026-01-02T12:00:00.000Z',
      ends_at: '2026-01-03T11:00:00.000Z'
    });

    expect(response.status).toBe(StatusCodes.OK);

    const parsed = getEventsResponseSchema.parse(response.body);
    expect(parsed.data.events).toHaveLength(2);
  });

  it('returns 400 when invalid params', async () => {
    const response = await request.get(path).query({
      starts_at: '2026-01-03T00:00:00.000Z',
      ends_at: '2026-01-01T00:00:00.000Z'
    });

    expect(response.status).toBe(StatusCodes.BAD_REQUEST);

    const parsed = errorResponseSchema.parse(response.body);
    expect(parsed.error.code).toBe('BAD_REQUEST');
  });
});
