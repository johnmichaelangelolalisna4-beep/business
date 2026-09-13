-- BaboyHub Row Level Security (RLS) Policies
-- Migration: 20260911000002_rls_policies.sql

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listing_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

-- Helper function to check if current user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==============================================================================
-- PROFILES POLICIES
-- ==============================================================================
-- Anyone can view profiles (needed for viewing seller information on listings)
CREATE POLICY "Public can view profiles"
ON public.profiles FOR SELECT
USING (true);

-- Users can insert their own profile
CREATE POLICY "Users can insert own profile"
ON public.profiles FOR INSERT
WITH CHECK (auth.uid() = id);

-- Users can update their own profile; admins can update any profile (e.g. verify badge)
CREATE POLICY "Users can update own profile or admin can update"
ON public.profiles FOR UPDATE
USING (auth.uid() = id OR public.is_admin())
WITH CHECK (auth.uid() = id OR public.is_admin());

-- ==============================================================================
-- LISTINGS POLICIES
-- ==============================================================================
-- Public can read available listings; Sellers can read their own (even if reserved/sold); Admins can read all
CREATE POLICY "Public read available listings, sellers and admins read all"
ON public.listings FOR SELECT
USING (
    status = 'available'
    OR auth.uid() = seller_id
    OR public.is_admin()
);

-- Authenticated users can insert listings if they are the seller
CREATE POLICY "Authenticated users can create listings"
ON public.listings FOR INSERT
WITH CHECK (
    auth.role() = 'authenticated'
    AND auth.uid() = seller_id
);

-- Sellers can update their own listings; Admins can moderate
CREATE POLICY "Sellers can update own listings, admin can moderate"
ON public.listings FOR UPDATE
USING (auth.uid() = seller_id OR public.is_admin())
WITH CHECK (auth.uid() = seller_id OR public.is_admin());

-- Sellers can delete their own listings; Admins can delete
CREATE POLICY "Sellers can delete own listings, admin can delete"
ON public.listings FOR DELETE
USING (auth.uid() = seller_id OR public.is_admin());

-- ==============================================================================
-- LISTING IMAGES POLICIES
-- ==============================================================================
-- Public can read listing images for visible listings
CREATE POLICY "Public can view listing images"
ON public.listing_images FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM public.listings
        WHERE listings.id = listing_images.listing_id
        AND (listings.status = 'available' OR listings.seller_id = auth.uid() OR public.is_admin())
    )
);

-- Listing owners can insert images
CREATE POLICY "Listing owner can insert images"
ON public.listing_images FOR INSERT
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.listings
        WHERE listings.id = listing_images.listing_id
        AND (listings.seller_id = auth.uid() OR public.is_admin())
    )
);

-- Listing owners can delete images
CREATE POLICY "Listing owner can delete images"
ON public.listing_images FOR DELETE
USING (
    EXISTS (
        SELECT 1 FROM public.listings
        WHERE listings.id = listing_images.listing_id
        AND (listings.seller_id = auth.uid() OR public.is_admin())
    )
);

-- ==============================================================================
-- MESSAGES POLICIES
-- ==============================================================================
-- Users can see messages where they are sender or receiver
CREATE POLICY "Users can view their own messages"
ON public.messages FOR SELECT
USING (auth.uid() = sender_id OR auth.uid() = receiver_id OR public.is_admin());

-- Authenticated users can send messages
CREATE POLICY "Users can send messages"
ON public.messages FOR INSERT
WITH CHECK (auth.uid() = sender_id);

-- Receiver can mark message as read
CREATE POLICY "Receiver can mark message as read"
ON public.messages FOR UPDATE
USING (auth.uid() = receiver_id)
WITH CHECK (auth.uid() = receiver_id);

-- ==============================================================================
-- REPORTS POLICIES
-- ==============================================================================
-- Any authenticated user can submit a report
CREATE POLICY "Authenticated users can submit reports"
ON public.reports FOR INSERT
WITH CHECK (auth.uid() = reported_by);

-- Only admins and the reporter can see reports
CREATE POLICY "Admins and reporters can view reports"
ON public.reports FOR SELECT
USING (auth.uid() = reported_by OR public.is_admin());

-- Only admins can update reports (mark resolved)
CREATE POLICY "Only admins can update reports"
ON public.reports FOR UPDATE
USING (public.is_admin())
WITH CHECK (public.is_admin());
