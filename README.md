# Event Aggregation Service

A TypeScript API for searching event sessions by date. A background job imports an XML catalog into PostgreSQL. Once a session has been imported, it stays searchable even if the feed goes offline or drops that session.

## Try it locally

With Docker Compose and Make installed, run the following command from the repository root.

```sh
make run
```

This creates a local `.env` from `.env.default` if needed and starts the API, PostgreSQL and a sample feed. No external account or API key is required. The first import runs on startup and repeats every minute.

Open [all sessions](http://localhost:8080/search) or request the afternoon show from another terminal.

```sh
curl -s 'http://localhost:8080/search?starts_at=2027-05-08T15:00:00Z&ends_at=2027-05-08T18:00:00Z'
```

The [sample catalog](demo/events) contains three sessions. This query returns one. The service generates the UUID on first import.

```json
{
  "data": {
    "events": [
      {
        "id": "a0943481-0614-4785-a102-817bc3d283a0",
        "title": "Live Room Sessions",
        "start_date": "2027-05-08",
        "start_time": "16:00:00",
        "end_date": "2027-05-08",
        "end_time": "17:30:00",
        "min_price": 18,
        "max_price": 26.5
      }
    ]
  },
  "error": null
}
```

Both bounds are optional and inclusive. Sessions must fall entirely within the requested interval. A session with no end time uses its start time for the upper bound. Responses use UTC. An invalid or reversed range returns HTTP 400.

### Simulate a feed outage

After the first successful import, stop the catalog and run the same search again. Even after the next scheduled import fails, the API can still read the last saved sessions.

```sh
docker compose --project-directory . -f docker/docker-compose.yml stop catalog
curl -s http://localhost:8080/search
docker compose --project-directory . -f docker/docker-compose.yml start catalog
```

To see an update, edit a price in `demo/events` and repeat the query after the next poll. The session keeps its UUID.

## Design

```text
XML catalog → provider adapter → validation → batch upsert → PostgreSQL
                                                                ↑
GET /search → request validation → date range query ─────────────┘
```

- **Ingestion** runs independently of HTTP requests. The [scheduler](src/shared/infrastructure/scheduler/scheduler.ts) skips overlapping runs within the process. Providers run concurrently, and one failed provider does not discard successful responses from others.
- **Identity** comes from the provider and its external session ID. The [repository](src/modules/events/infrastructure/postgres-event-repository/postgres-event-repository.ts) writes batches of up to 1,000 sessions. Reimporting a session updates its details in place. A missing session does not imply deletion.
- **Search** reads only PostgreSQL, ordered by start time. The [schema](migrations/001_init.sql) indexes that column and enforces uniqueness per source.

### Trade-offs

Search can return stale data during an outage. Before the first successful import an empty result is possible. The service retains the latest known values for each session, without a revision history.

The demo assumes one application instance, distinct session keys within a batch and a catalog small enough to parse in memory. Multiple replicas would need a single owner for scheduled imports. Large result sets would benefit from cursor pagination.

## Tests

```sh
make build
make lint
make unit-test
make integration-test
make e2e-test
```

Unit tests cover domain rules, mapping, retries and scheduling. Integration tests exercise PostgreSQL. End-to-end tests start the HTTP server and validate responses against the API schema.

The database suites **truncate the events table**. The Make targets use a separate Compose project and a dedicated `events_test` database. For manual runs, use only a disposable database with that name.

To stop the test services, run `docker compose --project-directory . -f docker/docker-compose.yml -p event-aggregation-tests down`. To stop the demo while keeping its data, run `docker compose --project-directory . -f docker/docker-compose.yml down`.
