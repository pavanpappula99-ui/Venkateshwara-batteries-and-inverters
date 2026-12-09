-- ============================================================================
-- 5. LOGIN DEVICES & LOCATION TRACKING TABLE + INDIA TIMEZONE (IST) SETUP
-- Run this in Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- Set Supabase Database & API roles timezone to India Standard Time (Asia/Kolkata, +05:30)
ALTER DATABASE postgres SET timezone TO 'Asia/Kolkata';
ALTER ROLE authenticator SET timezone TO 'Asia/Kolkata';
ALTER ROLE authenticated SET timezone TO 'Asia/Kolkata';
ALTER ROLE anon SET timezone TO 'Asia/Kolkata';
SET TIME ZONE 'Asia/Kolkata';

CREATE TABLE IF NOT EXISTS public.login_devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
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
    status TEXT NOT NULL DEFAULT 'logged_in' CHECK (status IN ('logged_in', 'logged_out')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    login_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_active_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    logged_out_at TIMESTAMPTZ
);

-- Ensure all columns exist if table was already created earlier
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS device_id TEXT;
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS device_name TEXT;
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS device_type TEXT;
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS browser TEXT;
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS os TEXT;
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS ip_address TEXT;
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS location TEXT;
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS latitude NUMERIC;
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS longitude NUMERIC;
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS login_method TEXT DEFAULT 'Password';
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'logged_in';
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS login_at TIMESTAMPTZ DEFAULT now();
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS last_active_at TIMESTAMPTZ DEFAULT now();
ALTER TABLE public.login_devices ADD COLUMN IF NOT EXISTS logged_out_at TIMESTAMPTZ;

-- Fix defaults on existing columns to use now() in database timezone (Asia/Kolkata)
ALTER TABLE public.login_devices ALTER COLUMN created_at SET DEFAULT now();
ALTER TABLE public.login_devices ALTER COLUMN login_at SET DEFAULT now();
ALTER TABLE public.login_devices ALTER COLUMN last_active_at SET DEFAULT now();

CREATE UNIQUE INDEX IF NOT EXISTS idx_login_devices_device_id
ON public.login_devices (device_id);

CREATE INDEX IF NOT EXISTS idx_login_devices_is_active
ON public.login_devices (is_active);

CREATE INDEX IF NOT EXISTS idx_login_devices_status
ON public.login_devices (status);

-- Grant table privileges to Supabase authenticated role
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE public.login_devices TO authenticated;

-- Row Level Security (RLS)
ALTER TABLE public.login_devices ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users full access on login_devices" ON public.login_devices;
CREATE POLICY "Authenticated users full access on login_devices"
ON public.login_devices FOR ALL TO authenticated USING (true) WITH CHECK (true);
