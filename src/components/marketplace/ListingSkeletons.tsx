"use client";

export function MinimalFilterBarSkeleton() {
  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 animate-pulse space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-[52px] bg-slate-100 rounded-xl" />
        ))}
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
        <div className="h-11 sm:w-64 bg-slate-100 rounded-lg" />
        <div className="h-11 sm:w-44 bg-slate-100 rounded-lg" />
      </div>
    </div>
  );
}

export function ListingCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col animate-pulse">
      <div className="aspect-[4/3] bg-slate-100 border-b border-slate-100" />
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="h-7 w-28 bg-slate-200 rounded-md" />
            <div className="h-5 w-20 bg-slate-100 rounded-md" />
          </div>
          <div className="h-5 w-4/5 bg-slate-200 rounded-md" />
          <div className="flex items-center gap-2 pt-1">
            <div className="h-6 w-20 bg-slate-100 rounded-md" />
            <div className="h-6 w-24 bg-slate-100 rounded-md" />
          </div>
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="h-3.5 w-32 bg-slate-100 rounded" />
            <div className="h-3.5 w-28 bg-slate-100 rounded" />
          </div>
        </div>
        <div className="h-11 w-full bg-slate-200 rounded-lg" />
      </div>
    </div>
  );
}

export function FeedGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ListingCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ListingDetailSkeleton() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] py-8 animate-pulse">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="h-4 w-48 bg-slate-200 rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[16/10] w-full bg-slate-200 rounded-2xl" />
            <div className="h-64 w-full bg-white border border-slate-200 rounded-2xl" />
          </div>
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="h-9 w-40 bg-slate-200 rounded-md" />
              <div className="h-6 w-full bg-slate-200 rounded-md" />
              <div className="h-11 w-full bg-slate-200 rounded-lg" />
              <div className="h-24 w-full bg-slate-100 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ModalLoadingFallback() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40">
      <div className="bg-white rounded-xl px-5 py-4 border border-slate-200 flex items-center gap-3">
        <div className="w-4 h-4 border-2 border-brand-700 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm font-medium text-slate-700">Binubuksan ang detalye...</span>
      </div>
    </div>
  );
}
