import { FeedGridSkeleton } from "@/components/marketplace/ListingSkeletons";

export default function RootLoading() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero skeleton placeholder */}
      <div className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="h-6 w-64 bg-slate-800 rounded-full animate-pulse" />
          <div className="h-10 w-96 max-w-full bg-slate-800 rounded-xl animate-pulse" />
          <div className="h-4 w-80 max-w-full bg-slate-800 rounded-md animate-pulse" />
        </div>
      </div>

      {/* Main Grid skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 pb-20">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 h-14 animate-pulse" />
        <FeedGridSkeleton count={8} />
      </div>
    </div>
  );
}
