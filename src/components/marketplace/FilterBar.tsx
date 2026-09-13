"use client";

import { MAJOR_PROVINCES, SearchFilters } from "@/lib/types";
import { ChevronDown, RotateCcw, MapPin, Sparkles } from "lucide-react";

interface FilterBarProps {
  filters: SearchFilters;
  onFilterChange: (newFilters: SearchFilters) => void;
  totalResults: number;
}

const SIMPLE_CATEGORIES = [
  { id: "all", label: "Lahat", sublabel: "Lahat ng baboy", emoji: "🐖" },
  { id: "piglet", label: "Biik", sublabel: "Pang-alaga", emoji: "🐷" },
  { id: "fattener", label: "Pang-katay", sublabel: "Lechon at karne", emoji: "🥩" },
  { id: "breeder", label: "Palahian", sublabel: "Inahin at barako", emoji: "🏆" },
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

  const handleReset = () => {
    onFilterChange({});
  };

  const hasFilter = Boolean(filters.category || (filters.province && filters.province !== "All Provinces") || filters.query);

  return (
    <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/80 shadow-soft space-y-4">
      {/* 4 Simple Category Tabs for Parents */}
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
          Pumili ng Uri ng Baboy:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {SIMPLE_CATEGORIES.map((cat) => {
            const isSelected = currentCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`p-3 sm:p-3.5 rounded-2xl flex items-center gap-3 text-left transition-all duration-200 border ${
                  isSelected
                    ? "bg-emerald-700 text-white border-emerald-700 shadow-md shadow-emerald-700/20 ring-2 ring-emerald-500/20"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200/80"
                }`}
              >
                <span className="text-2xl shrink-0">{cat.emoji}</span>
                <div className="min-w-0">
                  <div className="font-extrabold text-sm sm:text-base leading-tight truncate">
                    {cat.label}
                  </div>
                  <div className={`text-[11px] font-medium truncate ${isSelected ? "text-emerald-100" : "text-slate-400"}`}>
                    {cat.sublabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Province Picker & Results Count in One Clean Row */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        {/* Province Picker */}
        <div className="flex items-center gap-2 flex-1 min-w-[240px] max-w-sm relative">
          <MapPin className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5 pointer-events-none" />
          <select
            value={filters.province || "All Provinces"}
            onChange={(e) => handleProvinceSelect(e.target.value)}
            className="w-full appearance-none text-xs sm:text-sm font-bold bg-slate-50 hover:bg-slate-100 border border-slate-200/90 rounded-2xl pl-10 pr-9 py-2.5 text-slate-800 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-600 outline-none transition cursor-pointer"
          >
            <option value="All Provinces">Lahat ng Probinsya (Luzon, Visayas, Mindanao)</option>
            {MAJOR_PROVINCES.filter((p) => p !== "All Provinces").map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
        </div>

        {/* Status / Reset */}
        <div className="flex items-center gap-3">
          <span className="text-xs sm:text-sm text-slate-500 font-semibold">
            May <strong className="text-emerald-800 font-extrabold">{totalResults}</strong> baboy na nahanap
          </span>

          {hasFilter && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 text-xs font-bold transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>I-clear</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
