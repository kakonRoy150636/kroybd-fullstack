-- KROY (ক্রয় বিডি) — Supabase Storage & Row-Level Security Helper
-- Run `npx prisma db push` first to create tables, then optionally run this in Supabase SQL Editor.

-- 1. Create public storage bucket for auto-generated template screenshots
INSERT INTO storage.buckets (id, name, public)
VALUES ('template-thumbnails', 'template-thumbnails', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Allow public read access to template thumbnails
CREATE POLICY "Public Read Template Thumbnails"
ON storage.objects FOR SELECT
USING (bucket_id = 'template-thumbnails');

-- 3. Enable RLS on application tables (service_role bypasses RLS automatically)
ALTER TABLE "Template" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Order" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AdminUser" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ScreenshotJob" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "SiteSetting" ENABLE ROW LEVEL SECURITY;

-- 4. Public read policy for published templates only
CREATE POLICY "Public can view published templates"
ON "Template" FOR SELECT
USING ("isPublished" = true);
