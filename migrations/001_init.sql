CREATE TABLE IF NOT EXISTS public.events (
  id UUID PRIMARY KEY,
  provider TEXT NOT NULL,
  external_id TEXT NOT NULL,
  title TEXT NOT NULL,
  start_at TIMESTAMPTZ NOT NULL,
  end_at TIMESTAMPTZ NULL,
  min_price NUMERIC(10,2) NULL,
  max_price NUMERIC(10,2) NULL,
  UNIQUE (provider, external_id)
);
CREATE INDEX IF NOT EXISTS idx_events_start_at ON public.events (start_at);
