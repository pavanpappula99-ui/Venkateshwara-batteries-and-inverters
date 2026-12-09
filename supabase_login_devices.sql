-- ============================================================================
-- 5. LOGIN DEVICES & LOCATION TRACKING TABLE
-- Run this in Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.login_devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    device_id TEXT NOT NULL,
    device_name TEXT NOT NULL,
    device_type TEXT,
    browser TEXT,
    os TEXT,
    ip_address TEXT,
    location TEXT,
    latitude NUMERIC,
    longitude NUMERIC,
    login_method TEXT DEFAULT 'Password',
    is_active BOOLEAN NOT NULL DEFAULT true,
    login_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    last_active_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    logged_out_at TIMESTAMPTZ
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_login_devices_device_id
ON public.login_devices (device_id);

CREATE INDEX IF NOT EXISTS idx_login_devices_is_active
ON public.login_devices (is_active);

-- Row Level Security (RLS)
ALTER TABLE public.login_devices ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users full access on login_devices" ON public.login_devices;
CREATE POLICY "Authenticated users full access on login_devices"
ON public.login_devices FOR ALL TO authenticated USING (true) WITH CHECK (true);
