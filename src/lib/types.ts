export type UserRole = 'buyer' | 'seller' | 'admin';
export type ListingStatus = 'available' | 'reserved' | 'sold';
export type HogCategory = 'piglet' | 'fattener' | 'breeder' | 'sow' | 'boar';

export interface Profile {
  id: string;
  full_name: string;
  phone?: string | null;
  role: UserRole;
  farm_name?: string | null;
  location?: string | null;
  avatar_url?: string | null;
  is_verified?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ListingImage {
  id: string;
  listing_id: string;
  image_url: string;
  sort_order: number;
  created_at?: string;
}

export interface Listing {
  id: string;
  seller_id: string;
  title: string;
  slug: string;
  description: string;
  breed: string;
  category: HogCategory;
  weight_kg: number;
  age_weeks: number;
  price: number;
  negotiable: boolean;
  quantity: number;
  province: string;
  city: string;
  barangay?: string | null;
  location: string;
  latitude?: number | null;
  longitude?: number | null;
  is_vaccinated: boolean;
  vaccine_details?: string | null;
  status: ListingStatus;
  views_count: number;
  created_at: string;
  updated_at?: string;
  seller?: Profile;
  images: string[];
}

export interface Message {
  id: string;
  listing_id?: string | null;
  sender_id: string;
  receiver_id: string;
  content: string;
  read_at?: string | null;
  created_at: string;
  sender?: Profile;
  receiver?: Profile;
  listing?: Listing;
}

export interface Report {
  id: string;
  listing_id: string;
  reported_by: string;
  reason: string;
  details?: string | null;
  resolved: boolean;
  created_at: string;
  listing?: Listing;
  reporter?: Profile;
}

export interface SearchFilters {
  query?: string;
  breed?: string;
  category?: string;
  province?: string;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  minWeight?: number;
  maxWeight?: number;
  postedWithinDays?: number;
  sortBy?: 'newest' | 'price_asc' | 'price_desc' | 'weight_desc' | 'popular';
}

export const POPULAR_BREEDS = [
  'All Breeds',
  'Landrace',
  'Large White',
  'Duroc',
  'Native (Baboy Kalan/Damo)',
  'Pietrain',
  'Hampshire',
  'Berkshire',
  'F1 Cross',
] as const;

export const HOG_CATEGORIES: { id: HogCategory; label: string; tagalog: string }[] = [
  { id: 'piglet', label: 'Piglets / Weanlings', tagalog: 'Biik' },
  { id: 'fattener', label: 'Fatteners', tagalog: 'Pang-katay / Laman' },
  { id: 'breeder', label: 'Breeders', tagalog: 'Palahian' },
  { id: 'sow', label: 'Sows / Gilts', tagalog: 'Inahin / Dumalaga' },
  { id: 'boar', label: 'Boars / Studs', tagalog: 'Barako' },
];

export const MAJOR_PROVINCES = [
  'All Provinces',
  'Batangas',
  'Bulacan',
  'Cebu',
  'Pampanga',
  'Davao del Sur',
  'Bukidnon',
  'Iloilo',
  'Pangasinan',
  'Tarlac',
  'Laguna',
  'Cavite',
  'Quezon',
  'Camarines Sur',
  'South Cotabato',
  'Negros Occidental',
] as const;
