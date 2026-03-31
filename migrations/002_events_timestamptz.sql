ALTER TABLE public.events
  ALTER COLUMN start_at TYPE timestamptz USING start_at AT TIME ZONE 'UTC',
  ALTER COLUMN end_at TYPE timestamptz USING end_at AT TIME ZONE 'UTC';
