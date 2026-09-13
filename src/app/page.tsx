import { Suspense } from "react";
import dynamic from "next/dynamic";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { SearchFilters } from "@/lib/types";
import { FeedGridSkeleton } from "@/components/marketplace/ListingSkeletons";
import Link from "next/link";
import {
  Heart,
  ShieldCheck,
  CheckCircle,
  PlusCircle,
  Search,
  PhoneCall,
  Home,
} from "lucide-react";

// React Lazy Load MarketplaceFeed for fast initial page render
const MarketplaceFeed = dynamic(
  () => import("@/components/marketplace/MarketplaceFeed").then((mod) => mod.MarketplaceFeed),
  {
    loading: () => <FeedGridSkeleton count={6} />,
    ssr: true,
  }
);

interface PageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function HomePage({ searchParams }: PageProps) {
  const query = typeof searchParams.q === "string" ? searchParams.q : undefined;
  const breed = typeof searchParams.breed === "string" ? searchParams.breed : undefined;
  const category = typeof searchParams.category === "string" ? searchParams.category : undefined;
  const province = typeof searchParams.province === "string" ? searchParams.province : undefined;
  const minPrice = searchParams.minPrice ? Number(searchParams.minPrice) : undefined;
  const maxPrice = searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined;
  const minWeight = searchParams.minWeight ? Number(searchParams.minWeight) : undefined;
  const maxWeight = searchParams.maxWeight ? Number(searchParams.maxWeight) : undefined;
  const sortBy = typeof searchParams.sortBy === "string" ? (searchParams.sortBy as SearchFilters["sortBy"]) : undefined;

  const filters: SearchFilters = {
    query,
    breed,
    category,
    province,
    minPrice,
    maxPrice,
    minWeight,
    maxWeight,
    sortBy,
  };

  const initialListings = await MarketplaceService.getListings(filters);

  return (
    <div className="min-h-screen bg-[#f8faf8]">
      {/* Minimalist, Warm Hero Section for Parents */}
      <section className="bg-gradient-to-b from-emerald-900 via-emerald-950 to-slate-900 text-white pt-8 sm:pt-12 pb-14 sm:pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          {/* Gentle Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs sm:text-sm font-bold backdrop-blur-md">
            <span>🐖 BaboyHub Pilipinas</span>
            <span className="text-emerald-400">&bull;</span>
            <span>Para sa Kabuhayan ng Pamilya</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
            Bili at Benta ng <span className="text-emerald-300">Baboy at Biik</span> Diretso sa Kulungan
          </h1>

          {/* Subtitle */}
          <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            Madaling makipag-ugnayan sa kapwa nag-aalaga ng baboy sa inyong probinsya. Walang ahente, walang komisyon — tawag o text lang!
          </p>

          {/* Simple Two-Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="#listings"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-900/40 transition-all"
            >
              <Search className="w-4 h-4" />
              <span>Maghanap ng Baboy</span>
            </a>
            <Link
              href="/dashboard/listings/new"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 text-white font-bold text-sm sm:text-base border border-white/20 backdrop-blur-md transition-all"
            >
              <PlusCircle className="w-4 h-4 text-emerald-300" />
              <span>Mag-post ng Baboy (Libre)</span>
            </Link>
          </div>

          {/* 3 Simple Peace-of-Mind Badges */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-emerald-200/90 font-semibold">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              Diretso sa Kulungan
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              Malulusog at May Bakuna
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              Direktang Tawag o SMS
            </span>
          </div>
        </div>
      </section>

      {/* Main Marketplace Feed Area */}
      <section id="listings" className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6 relative z-20 pb-32 sm:pb-24">
        <Suspense fallback={<FeedGridSkeleton count={6} />}>
          <MarketplaceFeed initialListings={initialListings} initialFilters={filters} />
        </Suspense>
      </section>
    </div>
  );
}
