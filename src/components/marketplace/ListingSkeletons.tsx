"use client";

export function MinimalFilterBarSkeleton() {
  return (
    <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs animate-pulse space-y-3">
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-10 w-28 bg-slate-100 rounded-2xl shrink-0" />
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 pt-1 border-t border-slate-100">
        <div className="h-9 w-44 bg-slate-100 rounded-xl" />
        <div className="h-5 w-24 bg-slate-100 rounded-md" />
      </div>
    </div>
  );
}

export function ListingCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col animate-pulse">
      {/* Image placeholder */}
      <div className="aspect-[4/3] bg-slate-100" />

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          {/* Price & Badge */}
          <div className="flex items-center justify-between">
            <div className="h-7 w-28 bg-slate-200 rounded-lg" />
            <div className="h-5 w-20 bg-slate-100 rounded-full" />
          </div>

          {/* Title lines */}
          <div className="h-5 w-4/5 bg-slate-200 rounded-md" />

          {/* Location & Specs */}
          <div className="flex items-center gap-2 pt-1">
            <div className="h-4 w-28 bg-slate-100 rounded-md" />
            <div className="h-4 w-16 bg-slate-100 rounded-md" />
          </div>

          <div className="h-3 w-32 bg-slate-100 rounded-md" />
        </div>

        {/* Big CTA Button placeholder */}
        <div className="pt-2 border-t border-slate-100">
          <div className="h-11 w-full bg-slate-200 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function FeedGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ListingCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ListingDetailSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50 py-6 sm:py-10 animate-pulse">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="h-4 w-48 bg-slate-200 rounded-md mb-4" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-[4/3] w-full bg-slate-200 rounded-3xl" />
          <div className="space-y-4">
            <div className="h-8 w-36 bg-slate-200 rounded-lg" />
            <div className="h-6 w-full bg-slate-200 rounded-md" />
            <div className="h-20 w-full bg-slate-100 rounded-2xl" />
            <div className="h-12 w-full bg-slate-200 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ModalLoadingFallback() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl p-6 shadow-2xl flex items-center gap-3 border border-slate-100">
        <div className="w-5 h-5 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-bold text-slate-700">Binubuksan ang detalye...</span>
      </div>
    </div>
  );
}
