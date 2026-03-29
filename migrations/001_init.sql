CREATE TABLE IF NOT EXISTS public.events (
  id UUID PRIMARY KEY,
  provider TEXT NOT NULL,
  external_id TEXT NOT NULL,
  title TEXT NOT NULL,
  start_at TIMESTAMP NOT NULL,
  end_at TIMESTAMP NULL,
  min_price INT NULL,
  max_price INT NULL,
  UNIQUE (provider, external_id)
);