"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";
import { Listing, SearchFilters } from "@/lib/types";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { ListingCard } from "./ListingCard";
import { MinimalFilterBarSkeleton, ListingCardSkeleton } from "./ListingSkeletons";
import { RotateCcw, HeartHandshake, Loader2 } from "lucide-react";

// React Lazy Load FilterBar to reduce initial bundle and speed up page load
const FilterBar = dynamic(
  () => import("./FilterBar").then((mod) => mod.FilterBar),
  {
    loading: () => <MinimalFilterBarSkeleton />,
    ssr: true,
  }
);

interface MarketplaceFeedProps {
  initialListings: Listing[];
  initialFilters: SearchFilters;
}

export function MarketplaceFeed({ initialListings, initialFilters }: MarketplaceFeedProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<SearchFilters>(initialFilters);
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [loading, setLoading] = useState(false);

  // Sync state when URL searchParams change
  useEffect(() => {
    const urlFilters: SearchFilters = {
      query: searchParams.get("q") || undefined,
      breed: searchParams.get("breed") || undefined,
      category: searchParams.get("category") || undefined,
      province: searchParams.get("province") || undefined,
      minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
      maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
      minWeight: searchParams.get("minWeight") ? Number(searchParams.get("minWeight")) : undefined,
      maxWeight: searchParams.get("maxWeight") ? Number(searchParams.get("maxWeight")) : undefined,
      sortBy: (searchParams.get("sortBy") as SearchFilters["sortBy"]) || undefined,
    };
    setFilters(urlFilters);

    async function fetchFiltered() {
      setLoading(true);
      const data = await MarketplaceService.getListings(urlFilters);
      setListings(data);
      setLoading(false);
    }
    fetchFiltered();
  }, [searchParams]);

  const handleFilterChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);

    const params = new URLSearchParams();
    if (newFilters.query) params.set("q", newFilters.query);
    if (newFilters.breed && newFilters.breed !== "All Breeds") params.set("breed", newFilters.breed);
    if (newFilters.category && newFilters.category !== "all") params.set("category", newFilters.category);
    if (newFilters.province && newFilters.province !== "All Provinces") params.set("province", newFilters.province);
    if (newFilters.minPrice) params.set("minPrice", String(newFilters.minPrice));
    if (newFilters.maxPrice) params.set("maxPrice", String(newFilters.maxPrice));
    if (newFilters.minWeight) params.set("minWeight", String(newFilters.minWeight));
    if (newFilters.maxWeight) params.set("maxWeight", String(newFilters.maxWeight));
    if (newFilters.sortBy && newFilters.sortBy !== "newest") params.set("sortBy", newFilters.sortBy);

    const qs = params.toString();
    router.push(qs ? `/?${qs}` : "/", { scroll: false });
  };

  return (
    <div className="space-y-6">
      {/* Lazy-Loaded Minimal Filter Bar */}
      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        totalResults={listings.length}
      />

      {/* Loading state */}
      {loading && (
        <div className="flex items-center justify-center py-10 text-slate-500 gap-2.5">
          <Loader2 className="w-5 h-5 animate-spin text-emerald-700" />
          <span className="text-sm font-semibold">Hinahanap ang mga baboy...</span>
        </div>
      )}

      {/* Minimalist 3-Column Grid for Parents */}
      {!loading && listings.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {listings.map((item) => (
            <ListingCard key={item.id} listing={item} />
          ))}
        </div>
      )}

      {/* Friendly Empty State */}
      {!loading && listings.length === 0 && (
        <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-10 sm:p-14 text-center max-w-md mx-auto my-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto text-2xl">
            🐷
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Walang Nakitang Baboy sa Kategoryang Ito
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            Maaaring pumili ng ibang probinsya o i-click ang &quot;Tingnan Lahat&quot; para makita ang iba pang mga post mula sa mga lokal na hog raisers.
          </p>
          <button
            onClick={() => handleFilterChange({})}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold rounded-2xl transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tingnan ang Lahat ng Baboy</span>
          </button>
        </div>
      )}
    </div>
  );
}
