-- SM3 Creative — re-apply RLS so Admin can read/write everything when authenticated.
-- Safe to run multiple times. Run in Supabase SQL Editor if Admin loads empty or saves fail.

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

CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Public read media_assets" ON public.media_assets FOR SELECT USING (true);
CREATE POLICY "Public read published projects" ON public.projects FOR SELECT USING (is_published = true);
CREATE POLICY "Public read published services" ON public.services FOR SELECT USING (is_published = true);
CREATE POLICY "Public read published clients" ON public.clients FOR SELECT USING (is_published = true);

CREATE POLICY "Auth full site_settings" ON public.site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth full media_assets" ON public.media_assets FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth full projects" ON public.projects FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth full services" ON public.services FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Auth full clients" ON public.clients FOR ALL TO authenticated USING (true) WITH CHECK (true);

INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read media bucket" ON storage.objects;
DROP POLICY IF EXISTS "Auth upload media" ON storage.objects;
DROP POLICY IF EXISTS "Auth update media" ON storage.objects;
DROP POLICY IF EXISTS "Auth delete media" ON storage.objects;

CREATE POLICY "Public read media bucket" ON storage.objects
  FOR SELECT USING (bucket_id = 'media');
CREATE POLICY "Auth upload media" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'media');
CREATE POLICY "Auth update media" ON storage.objects
  FOR UPDATE TO authenticated USING (bucket_id = 'media');
CREATE POLICY "Auth delete media" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'media');
