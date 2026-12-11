"use client";

import { MAJOR_PROVINCES, SearchFilters } from "@/lib/types";
import {
  ChevronDown,
  RotateCcw,
  MapPin,
  LayoutGrid,
  Sprout,
  Scale,
  Award,
  ArrowUpDown,
} from "lucide-react";

interface FilterBarProps {
  filters: SearchFilters;
  onFilterChange: (newFilters: SearchFilters) => void;
  totalResults: number;
}

const SIMPLE_CATEGORIES = [
  { id: "all", label: "Lahat", sublabel: "Lahat ng baboy", icon: LayoutGrid },
  { id: "piglet", label: "Biik", sublabel: "Pang-alaga", icon: Sprout },
  { id: "fattener", label: "Pang-katay", sublabel: "Lechon at karne", icon: Scale },
  { id: "breeder", label: "Palahian", sublabel: "Inahin at barako", icon: Award },
];

export function FilterBar({ filters, onFilterChange, totalResults }: FilterBarProps) {
  const currentCategory = filters.category || "all";

  const handleCategorySelect = (categoryId: string) => {
    onFilterChange({
      ...filters,
      category: categoryId === "all" ? undefined : categoryId,
    });
  };

  const handleProvinceSelect = (province: string) => {
    onFilterChange({
      ...filters,
      province: province === "All Provinces" ? undefined : province,
    });
  };

  const handleSortSelect = (sortBy: string) => {
    onFilterChange({
      ...filters,
      sortBy: sortBy === "newest" ? undefined : (sortBy as SearchFilters["sortBy"]),
    });
  };

  const handleReset = () => {
    onFilterChange({});
  };

  const hasFilter = Boolean(
    filters.category ||
      (filters.province && filters.province !== "All Provinces") ||
      filters.query ||
      (filters.sortBy && filters.sortBy !== "newest")
  );

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-5">
      {/* Category Selector */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Uri ng Baboy
          </span>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            <strong className="font-semibold text-slate-900">{totalResults}</strong>{" "}
            {totalResults === 1 ? "post" : "posts"}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {SIMPLE_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = currentCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                aria-pressed={isSelected}
                className={`min-h-[52px] px-4 py-3 rounded-xl flex items-center gap-3 text-left border transition-colors duration-150 ${
                  isSelected
                    ? "bg-brand-700 text-white border-brand-700"
                    : "bg-[#FAFAFA] hover:bg-slate-100/80 text-slate-800 border-slate-200 hover:border-slate-300"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? "bg-white/15 text-white"
                      : "bg-white border border-slate-200 text-slate-600"
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm leading-tight truncate">
                    {cat.label}
                  </div>
                  <div
                    className={`text-xs truncate mt-0.5 ${
                      isSelected ? "text-emerald-100" : "text-slate-500"
                    }`}
                  >
                    {cat.sublabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Location, Sort & Reset Controls */}
      <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1">
          {/* Province Picker */}
          <div className="relative flex-1 sm:max-w-xs">
            <MapPin
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <select
              value={filters.province || "All Provinces"}
              onChange={(e) => handleProvinceSelect(e.target.value)}
              aria-label="Pumili ng Probinsya"
              className="w-full h-11 appearance-none text-sm font-medium bg-[#FAFAFA] hover:bg-slate-100/70 border border-slate-200 rounded-lg pl-10 pr-9 text-slate-800 focus:bg-white focus:border-brand-700 focus:ring-0 transition-colors duration-150 cursor-pointer"
            >
              <option value="All Provinces">Lahat ng Probinsya</option>
              {MAJOR_PROVINCES.filter((p) => p !== "All Provinces").map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Sort Picker */}
          <div className="relative sm:w-52">
            <ArrowUpDown
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <select
              value={filters.sortBy || "newest"}
              onChange={(e) => handleSortSelect(e.target.value)}
              aria-label="Ayusin ang mga resulta"
              className="w-full h-11 appearance-none text-sm font-medium bg-[#FAFAFA] hover:bg-slate-100/70 border border-slate-200 rounded-lg pl-10 pr-9 text-slate-800 focus:bg-white focus:border-brand-700 focus:ring-0 transition-colors duration-150 cursor-pointer"
            >
              <option value="newest">Pinakabago</option>
              <option value="price_asc">Presyo: Mababa pataas</option>
              <option value="price_desc">Presyo: Mataas pababa</option>
              <option value="weight_desc">Pinakamabigat</option>
            </select>
            <ChevronDown
              className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Active Query Badge / Reset */}
        {hasFilter && (
          <div className="flex items-center justify-between sm:justify-end gap-2">
            {filters.query && (
              <span className="text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-1.5 rounded-md truncate max-w-[180px]">
                Hanap: &ldquo;{filters.query}&rdquo;
              </span>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 rounded-lg bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 text-xs font-semibold border border-slate-200 transition-colors duration-150 shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>I-clear ang filter</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
