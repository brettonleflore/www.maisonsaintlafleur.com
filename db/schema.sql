-- Maison St. LaFleur booking system schema.
-- Run this once against your Postgres database (Vercel Postgres, Neon,
-- Supabase, or any standard Postgres) before the site goes live with
-- real booking data. Safe to re-run: every statement is idempotent.

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL
);

-- Nightly price windows. A stay's per-night price is the override that
-- matches that night, falling back to settings.base_price_cents.
CREATE TABLE IF NOT EXISTS price_overrides (
  id SERIAL PRIMARY KEY,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL, -- exclusive
  price_cents INTEGER NOT NULL,
  label TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT price_overrides_valid_range CHECK (end_date > start_date)
);

-- Date ranges that are not bookable, whether blocked by hand or synced
-- from an external calendar (Airbnb, VRBO).
CREATE TABLE IF NOT EXISTS blocked_ranges (
  id SERIAL PRIMARY KEY,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL, -- exclusive (the checkout date)
  source TEXT NOT NULL DEFAULT 'manual', -- 'manual' | ical_sources.label
  note TEXT,
  external_uid TEXT, -- ICS UID, for dedup on re-sync; null for manual blocks
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT blocked_ranges_valid_range CHECK (end_date > start_date)
);

CREATE INDEX IF NOT EXISTS blocked_ranges_dates_idx
  ON blocked_ranges (start_date, end_date);
CREATE INDEX IF NOT EXISTS blocked_ranges_source_uid_idx
  ON blocked_ranges (source, external_uid);

-- External calendars to sync (Airbnb "Export Calendar" / VRBO iCal link).
CREATE TABLE IF NOT EXISTS ical_sources (
  id SERIAL PRIMARY KEY,
  label TEXT NOT NULL,
  url TEXT NOT NULL,
  last_synced_at TIMESTAMPTZ,
  last_sync_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Direct bookings made through this site's Stripe checkout.
CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL, -- exclusive
  guests INTEGER NOT NULL,
  guest_name TEXT NOT NULL,
  guest_email TEXT NOT NULL,
  message TEXT,
  amount_cents INTEGER NOT NULL,
  stripe_session_id TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending' | 'paid' | 'expired' | 'canceled'
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  paid_at TIMESTAMPTZ,
  CONSTRAINT bookings_valid_range CHECK (end_date > start_date)
);

CREATE INDEX IF NOT EXISTS bookings_dates_idx ON bookings (start_date, end_date);
CREATE INDEX IF NOT EXISTS bookings_status_idx ON bookings (status);

-- Seed defaults (safe no-op if already present).
INSERT INTO settings (key, value)
VALUES
  ('base_price_cents', '65000'),   -- $650/night starting point -- edit in /admin
  ('cleaning_fee_cents', '20000'), -- $200 -- edit in /admin
  ('min_nights', '2')
ON CONFLICT (key) DO NOTHING;
