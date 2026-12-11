import { FeedGridSkeleton, MinimalFilterBarSkeleton } from "@/components/marketplace/ListingSkeletons";

export default function RootLoading() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="bg-white border-b border-slate-200 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pulse">
          <div className="lg:col-span-7 space-y-4">
            <div className="h-6 w-48 bg-slate-200 rounded-full" />
            <div className="h-12 w-full max-w-xl bg-slate-200 rounded-lg" />
            <div className="h-5 w-3/4 bg-slate-100 rounded-md" />
            <div className="flex gap-3 pt-2">
              <div className="h-11 w-40 bg-slate-200 rounded-lg" />
              <div className="h-11 w-44 bg-slate-100 rounded-lg" />
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="col-span-2 h-24 bg-slate-100 rounded-2xl border border-slate-200" />
            <div className="h-24 bg-slate-100 rounded-2xl border border-slate-200" />
            <div className="h-24 bg-slate-100 rounded-2xl border border-slate-200" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <MinimalFilterBarSkeleton />
        <FeedGridSkeleton count={6} />
      </div>
    </div>
  );
}
