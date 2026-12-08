-- SM3 Creative — full permission + RLS repair
-- Run this ONCE in Supabase → SQL Editor (as postgres / dashboard role).
-- Fixes: permission denied for table X [42501] even when tables have data.

-- 1. Table privileges for API roles
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT ON TABLES TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT ALL ON TABLES TO service_role;

GRANT SELECT ON public.site_settings, public.media_assets, public.projects, public.services, public.clients TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_settings, public.media_assets, public.projects, public.services, public.clients TO authenticated;

-- 2. Ensure RLS is on
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;

-- 3. Drop every existing policy on these tables
DO $$
DECLARE
  pol RECORD;
BEGIN
  FOR pol IN
    SELECT policyname, tablename
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename IN ('site_settings', 'media_assets', 'projects', 'services', 'clients')
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', pol.policyname, pol.tablename);
  END LOOP;
END $$;

-- 4. Public (anon) can read published content
CREATE POLICY "anon_read_site_settings"
  ON public.site_settings FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "anon_read_media_assets"
  ON public.media_assets FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "anon_read_published_projects"
  ON public.projects FOR SELECT TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "anon_read_published_services"
  ON public.services FOR SELECT TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "anon_read_published_clients"
  ON public.clients FOR SELECT TO anon, authenticated
  USING (is_published = true);

-- 5. Authenticated (Admin) full access
CREATE POLICY "auth_all_site_settings"
  ON public.site_settings FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "auth_all_media_assets"
  ON public.media_assets FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "auth_all_projects"
  ON public.projects FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "auth_all_services"
  ON public.services FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "auth_all_clients"
  ON public.clients FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

CREATE POLICY "auth_select_all_projects"
  ON public.projects FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "auth_select_all_services"
  ON public.services FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "auth_select_all_clients"
  ON public.clients FOR SELECT TO authenticated
  USING (true);

-- 6. Storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

DO $$
BEGIN
  BEGIN DROP POLICY IF EXISTS "Public read media bucket" ON storage.objects; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP POLICY IF EXISTS "Auth upload media" ON storage.objects; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP POLICY IF EXISTS "Auth update media" ON storage.objects; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP POLICY IF EXISTS "Auth delete media" ON storage.objects; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP POLICY IF EXISTS "anon_read_media_bucket" ON storage.objects; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP POLICY IF EXISTS "auth_write_media_bucket" ON storage.objects; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP POLICY IF EXISTS "auth_insert_media_bucket" ON storage.objects; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP POLICY IF EXISTS "auth_update_media_bucket" ON storage.objects; EXCEPTION WHEN OTHERS THEN NULL; END;
  BEGIN DROP POLICY IF EXISTS "auth_delete_media_bucket" ON storage.objects; EXCEPTION WHEN OTHERS THEN NULL; END;
END $$;

CREATE POLICY "anon_read_media_bucket"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'media');

CREATE POLICY "auth_insert_media_bucket"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media');

CREATE POLICY "auth_update_media_bucket"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'media');

CREATE POLICY "auth_delete_media_bucket"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'media');

-- 7. Verification counts
SELECT 'site_settings' AS table_name, COUNT(*)::int AS rows FROM public.site_settings
UNION ALL SELECT 'media_assets', COUNT(*)::int FROM public.media_assets
UNION ALL SELECT 'projects', COUNT(*)::int FROM public.projects
UNION ALL SELECT 'services', COUNT(*)::int FROM public.services
UNION ALL SELECT 'clients', COUNT(*)::int FROM public.clients;
