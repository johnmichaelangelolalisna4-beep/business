"use client";

import { useEffect, useState } from "react";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { Listing, Report } from "@/lib/types";
import { ShieldAlert, CheckCircle2, Trash2 } from "lucide-react";

export default function AdminDashboardPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    const repList = await MarketplaceService.getReports();
    const list = await MarketplaceService.getListings();
    setReports(repList);
    setListings(list);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleResolveReport = async (reportId: string) => {
    await MarketplaceService.resolveReport(reportId);
    loadData();
  };

  const handleDeleteListing = async (listingId: string) => {
    if (confirm("Alisin ang listing na ito sa platform dahil sa paglabag?")) {
      await MarketplaceService.deleteListing(listingId);
      loadData();
    }
  };

  const resolvedCount = reports.filter((r) => r.resolved).length;
  const pendingCount = reports.filter((r) => !r.resolved).length;

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Flat Dark Console Header */}
        <section className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 text-amber-400 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white tracking-[-0.02em]">
                Moderation &amp; Admin Console
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Pangangasiwa sa mga iniulat na ad, biosecurity compliance, at verifications.
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            System Operational
          </span>
        </section>

        {/* Tabular KPI Strip */}
        <section aria-label="Moderation statistics" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-1.5">
            <span className="text-xs font-medium text-slate-500 block">
              Kabuuang Listings
            </span>
            <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums block">
              {listings.length}
            </span>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-1.5">
            <span className="text-xs font-medium text-slate-500 block">
              Kabuuang Ulat
            </span>
            <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums block">
              {reports.length}
            </span>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-1.5">
            <span className="text-xs font-medium text-slate-500 block">
              Naresolbang Ulat
            </span>
            <span className="font-display text-2xl sm:text-3xl font-bold text-brand-700 tabular-nums block">
              {resolvedCount}
            </span>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-1.5">
            <span className="text-xs font-medium text-slate-500 block">
              Pending Moderation
            </span>
            <span className="font-display text-2xl sm:text-3xl font-bold text-rose-700 tabular-nums block">
              {pendingCount}
            </span>
          </div>
        </section>

        {/* Reported Content Queue */}
        <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Ulat ng Komunidad (Reported Listings)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Suriin ang mga reklamo ukol sa maling presyo, scam, o biosecurity.
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              {pendingCount} naghihintay ng aksyon
            </span>
          </div>

          <div className="divide-y divide-slate-200">
            {loading ? (
              <div className="p-10 text-center text-sm text-slate-500">
                Sinusuri ang moderation queue...
              </div>
            ) : reports.length === 0 ? (
              <div className="p-10 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-brand-600 mx-auto" />
                <p className="text-sm font-semibold text-slate-900">
                  Walang aktibong report
                </p>
                <p className="text-xs text-slate-500">
                  Malinis ang queue sa kasalukuyan.
                </p>
              </div>
            ) : (
              reports.map((rep) => (
                <div
                  key={rep.id}
                  className="p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 hover:bg-[#FAFAFA] transition-colors duration-150"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[11px] font-semibold uppercase px-2 py-0.5 rounded border ${
                          rep.resolved
                            ? "bg-brand-50 text-brand-800 border-brand-200"
                            : "bg-rose-50 text-rose-800 border-rose-200"
                        }`}
                      >
                        {rep.resolved ? "Naresolba" : "Pending Review"}
                      </span>
                      <span className="font-semibold text-sm text-slate-900">
                        {rep.reason}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600">
                      Listing:{" "}
                      <strong className="font-semibold text-slate-900">
                        {rep.listing?.title || rep.listing_id}
                      </strong>
                    </p>

                    {rep.details && (
                      <p className="text-xs text-slate-500 leading-relaxed">
                        &ldquo;{rep.details}&rdquo;
                      </p>
                    )}

                    <p className="text-xs text-slate-400 tabular-nums">
                      Iniulat ni {rep.reporter?.full_name || "Buyer"} &middot;{" "}
                      {rep.created_at.slice(0, 10)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                    {!rep.resolved && (
                      <button
                        type="button"
                        onClick={() => handleResolveReport(rep.id)}
                        className="flex-1 lg:flex-initial min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-brand-700 hover:bg-brand-800 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150"
                      >
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Mark as Resolved</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDeleteListing(rep.listing_id)}
                      className="flex-1 lg:flex-initial min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-white hover:bg-rose-50 text-rose-700 text-xs sm:text-sm font-semibold rounded-lg border border-rose-200 transition-colors duration-150"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span>Tanggalin ang Post</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
