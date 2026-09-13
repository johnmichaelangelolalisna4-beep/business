# BaboyHub Deployment & Setup Guide

This guide walks you through deploying **BaboyHub (Pig Buy & Sell Marketplace PWA)** to **Vercel** and connecting it to a live **Supabase** backend.

---

## 1. Quick Local Start (Zero Setup Mode)

The project includes an automatic in-memory / local storage fallback provider with Philippine hog seed data. You can run and test the full application immediately without waiting for Supabase credentials:

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## 2. Supabase Backend Setup

### Step 2.1: Create a Supabase Project
1. Go to [https://database.new](https://database.new) and create a new project.
2. Select a region close to the Philippines (e.g., `Singapore (ap-southeast-1)`).
3. Copy your **Project URL** and **anon public key** from `Project Settings > API`.

### Step 2.2: Run Database Schema & RLS Migrations
Open the **SQL Editor** in your Supabase dashboard:
1. Copy the contents of `supabase/schema.sql` and run it.
   - This creates `profiles`, `listings`, `listing_images`, `messages`, and `reports`.
   - It sets up the full-text search `tsvector` index and triggers.
   - It applies strict Row Level Security (RLS) policies.
2. Next, copy and run `supabase/migrations/20260911000003_storage.sql` to configure the `listing-images` and `avatars` storage buckets.
3. (Optional) Run `supabase/seed.sql` to populate sample Philippine hog raiser listings, realistic breeds, weights, and photos.

---

## 3. Environment Variables Configuration

Create or update `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
```

---

## 4. Deploying to Vercel

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Import the project into [Vercel](https://vercel.com/new).
3. Set the Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://baboyhub.ph` or your `*.vercel.app` domain)
4. Framework Preset: **Next.js**
5. Click **Deploy**.

---

## 5. PWA & Offline Verification

BaboyHub meets all Progressive Web App (PWA) requirements:
- **Web App Manifest**: Located at `/manifest.webmanifest` with icons, standalone display mode, and theme color `#15803d`.
- **Service Worker**: Registered via `/sw.js`. Caches the application shell and provides a dedicated offline screen at `/offline` for rural areas with weak 3G/data connections.
- **Install Prompt**: An interactive "Install App" banner triggers automatically on mobile browsers.

---

## 6. SEO Features & Lighthouse Audit

- **Server-Side Rendering (SSR)**: Public feed (`/`), local landing pages (`/pigs-for-sale/[region]`), and listing details (`/listings/[slug]`) are rendered server-side so search engine crawlers index complete data.
- **JSON-LD Structured Data**:
  - `Product` & `Offer` Schema markup on listing detail pages.
  - `BreadcrumbList` navigation schema.
  - `Organization` schema on the root layout.
- **Sitemap & Robots**:
  - Auto-generated sitemap at `/sitemap.xml` including all active listings and regional pages.
  - Robots configuration at `/robots.txt`.
