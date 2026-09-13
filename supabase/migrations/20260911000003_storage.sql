-- BaboyHub Storage Buckets & Policies Migration
-- Migration: 20260911000003_storage.sql

-- 1. Create Buckets
INSERT INTO storage.buckets (id, name, public)
VALUES ('listing-images', 'listing-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;

INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- 2. Storage Policies for listing-images
-- Public can view images
CREATE POLICY "Public can view listing images"
ON storage.objects FOR SELECT
USING (bucket_id = 'listing-images');

-- Authenticated users can upload listing images
CREATE POLICY "Authenticated users can upload listing images"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'listing-images'
    AND auth.role() = 'authenticated'
);

-- Users can delete their own uploaded listing images
CREATE POLICY "Users can delete own listing images"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'listing-images'
    AND (auth.uid() = owner OR auth.uid()::text = (storage.foldername(name))[1])
);

-- 3. Storage Policies for avatars
CREATE POLICY "Public can view avatars"
ON storage.objects FOR SELECT
USING (bucket_id = 'avatars');

CREATE POLICY "Authenticated users can upload avatars"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'avatars'
    AND auth.role() = 'authenticated'
);

CREATE POLICY "Users can update/delete their avatars"
ON storage.objects FOR UPDATE
USING (bucket_id = 'avatars' AND auth.uid() = owner);

CREATE POLICY "Users can delete their avatars"
ON storage.objects FOR DELETE
USING (bucket_id = 'avatars' AND auth.uid() = owner);
