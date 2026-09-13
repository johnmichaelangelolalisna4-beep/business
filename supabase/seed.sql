-- ==============================================================================
-- BABOYHUB SEED DATA SCRIPT
-- Realistic sample profiles, listings, images, and reviews for Philippine hog marketplace
-- ==============================================================================

-- Note: In a fresh Supabase instance, insert demo users into auth.users or profiles directly.
-- For local / testing environments, we populate mock profiles:

INSERT INTO public.profiles (id, full_name, phone, role, farm_name, location, avatar_url, is_verified)
VALUES
    ('a0000000-0000-0000-0000-000000000001', 'Mang Cardo Santos', '+63 917 842 1928', 'seller', 'Santos Family Hog Farm', 'Lipa City, Batangas', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80', true),
    ('a0000000-0000-0000-0000-000000000002', 'Elena Dela Cruz', '+63 918 555 4910', 'seller', 'Bulacan Agro Piggery', 'San Ildefonso, Bulacan', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80', true),
    ('a0000000-0000-0000-0000-000000000003', 'Tatay Ben Morales', '+63 920 314 9901', 'seller', 'Morales Native Baboy Haven', 'Malaybalay, Bukidnon', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80', true),
    ('a0000000-0000-0000-0000-000000000004', 'Davao Prime Genetics', '+63 927 619 8832', 'seller', 'Davao Prime Swine Breeding Center', 'Calinan, Davao City', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80', true),
    ('a0000000-0000-0000-0000-000000000005', 'Kuya Jun Bicol Piggery', '+63 999 123 4567', 'seller', 'Naga Green Piggery', 'Naga City, Camarines Sur', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=250&q=80', false),
    ('a0000000-0000-0000-0000-000000000099', 'BaboyHub Admin', '+63 917 000 0000', 'admin', 'BaboyHub Moderation Office', 'Quezon City, Metro Manila', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80', true)
ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    phone = EXCLUDED.phone,
    role = EXCLUDED.role,
    farm_name = EXCLUDED.farm_name,
    location = EXCLUDED.location,
    is_verified = EXCLUDED.is_verified;

-- Insert Listings
INSERT INTO public.listings (
    id, seller_id, title, slug, description, breed, category, weight_kg, age_weeks,
    price, negotiable, quantity, province, city, barangay, location, latitude, longitude,
    is_vaccinated, vaccine_details, status, views_count
) VALUES
(
    'b0000000-0000-0000-0000-000000000001',
    'a0000000-0000-0000-0000-000000000001',
    'High Quality Landrace Piglets (Biik) - Malalakas Kumain, Dewormed & Iron Given',
    'landrace-piglets-biik-lipa-batangas',
    'Available 15 heads high-grade Landrace piglets. Complete iron shots, vitamins, and 1st deworming done. Proven fast growers galing sa imported bloodline sow. Pwedeng pumili sa kulungan sa Lipa City, Batangas. Call or SMS directly for wholesale discount kung kukunin lahat.',
    'Landrace',
    'piglet',
    14.50,
    6,
    3200.00,
    true,
    15,
    'Batangas',
    'Lipa City',
    'Sabang',
    'Lipa City, Batangas',
    13.9419,
    121.1644,
    true,
    'Iron shot, Parvo-Lepto, Dewormed',
    'available',
    428
),
(
    'b0000000-0000-0000-0000-000000000002',
    'a0000000-0000-0000-0000-000000000002',
    'Ready-to-Harvest Fatteners (95-105kg) - Magandang Laman, Mababa Backfat',
    'ready-to-harvest-fatteners-san-ildefonso-bulacan',
    '30 heads available commercial fatteners, timbang 95 to 105 kilos. Fed with commercial quality feed with good FCR (Feed Conversion Ratio). Ready for meat shop, slaughterhouse, o lechonan. Clean certification provided. Pickup in San Ildefonso, Bulacan. Inquire now!',
    'Large White',
    'fattener',
    100.00,
    20,
    14800.00,
    true,
    30,
    'Bulacan',
    'San Ildefonso',
    'Pala-Pala',
    'San Ildefonso, Bulacan',
    15.0784,
    120.9417,
    true,
    'Mycoplasma, Hog Cholera, Dewormed',
    'available',
    612
),
(
    'b0000000-0000-0000-0000-000000000003',
    'a0000000-0000-0000-0000-000000000003',
    'Organic Native Baboy (Baboy Kalan / Damo) Free-Range For Lechon & Breeding',
    'organic-native-baboy-damo-malaybalay-bukidnon',
    'Authentic black native pigs raised free-range organically in Bukidnon! Napakasarap at malutong ang balat kapag inilechon, siksik ang lasa. Perfect din pang-start ng low-maintenance native pig farm. Sobrang tibay sa sakit at matipid pakainin ng dahon ng kangkong, kamote, at darak.',
    'Native (Baboy Kalan/Damo)',
    'breeder',
    35.00,
    24,
    5500.00,
    false,
    8,
    'Bukidnon',
    'Malaybalay City',
    'Aglayan',
    'Malaybalay City, Bukidnon',
    8.1575,
    125.1278,
    true,
    'Natural immunity, Herbal dewormed',
    'available',
    889
),
(
    'b0000000-0000-0000-0000-000000000004',
    'a0000000-0000-0000-0000-000000000004',
    'Purebred Duroc Junior Boar - Heavy Muscle Genetics for Stud Service or Breeding',
    'purebred-duroc-junior-boar-calinan-davao',
    'Top-tier Red Duroc Junior Boar galing sa tested bloodline. Mahaba ang katawan, malaki ang ham, at matigas ang tindig. Great terminal sire for producing high yield pork carcasses with great marbling. Complete veterinary records and pedigree paper available upon request.',
    'Duroc',
    'boar',
    85.00,
    30,
    27500.00,
    true,
    1,
    'Davao del Sur',
    'Davao City',
    'Calinan',
    'Calinan, Davao City',
    7.1852,
    125.4578,
    true,
    'Complete Swine Respiratory & Reproductive Vaccine Series',
    'available',
    1150
),
(
    'b0000000-0000-0000-0000-000000000005',
    'a0000000-0000-0000-0000-000000000002',
    'F1 Gilt Breeders (Landrace x Large White Cross) - High Litter Size Mothering Line',
    'f1-gilt-breeders-bulacan',
    'Special batch of 6 heads F1 Gilts. Tested for teat count (minimum 14 functional teats). Tamang-tama for farm expansion and high milk-producing mothers. Age is 6.5 months, ready for first breeding cycle in 2 to 3 weeks.',
    'F1 Cross',
    'sow',
    92.00,
    26,
    18500.00,
    true,
    6,
    'Bulacan',
    'San Ildefonso',
    'San Juan',
    'San Ildefonso, Bulacan',
    15.0800,
    120.9500,
    true,
    'PRRS, Circovirus, Parvo-Lepto',
    'available',
    340
),
(
    'b0000000-0000-0000-0000-000000000006',
    'a0000000-0000-0000-0000-000000000005',
    'Pietrain Cross Weanlings (Biik) - Mabilis Lumaki at Malapad Likod',
    'pietrain-cross-weanlings-naga-city',
    'Malalaking bulas na Pietrain cross weanlings. 45 days old, sanay na kumain ng booster pellets. Active and alert, dry bedding management. Located in Concepcion Pequeña, Naga City. Open for delivery nearby or barn pickup.',
    'Pietrain',
    'piglet',
    13.00,
    6,
    2950.00,
    true,
    12,
    'Camarines Sur',
    'Naga City',
    'Concepcion Pequeña',
    'Naga City, Camarines Sur',
    13.6218,
    123.1948,
    true,
    'Complete iron & multivitamin booster, 1st deworming',
    'available',
    520
)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    price = EXCLUDED.price,
    views_count = EXCLUDED.views_count;

-- Insert Listing Images
INSERT INTO public.listing_images (listing_id, image_url, sort_order)
VALUES
    ('b0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1000&q=80', 1),
    ('b0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=1000&q=80', 2),
    ('b0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1563281577-a7be47e20db9?auto=format&fit=crop&w=1000&q=80', 1),
    ('b0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1000&q=80', 1),
    ('b0000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1000&q=80', 1),
    ('b0000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1000&q=80', 1),
    ('b0000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1000&q=80', 1);
