"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { Listing, Report } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import {
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  AlertTriangle,
  ExternalLink,
  Users,
  Layers,
  Sparkles,
} from "lucide-react";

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

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Admin Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center font-black text-xl">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white">
                BaboyHub Moderation & Admin
              </h1>
              <p className="text-xs text-slate-400">
                Pangangasiwa sa mga iniulat na ad, kaligtasan sa biosecurity, at verifications.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> System Operational
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <span className="text-xs text-slate-500 font-bold block mb-1">Kabuuang Listings</span>
            <span className="text-2xl font-black text-slate-900">{listings.length}</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <span className="text-xs text-slate-500 font-bold block mb-1">Mga Iniulat (Reports)</span>
            <span className="text-2xl font-black text-amber-600">{reports.length}</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <span className="text-xs text-slate-500 font-bold block mb-1">Naresolbang Ulat</span>
            <span className="text-2xl font-black text-emerald-600">
              {reports.filter((r) => r.resolved).length}
            </span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <span className="text-xs text-slate-500 font-bold block mb-1">Pending Moderation</span>
            <span className="text-2xl font-black text-rose-600">
              {reports.filter((r) => !r.resolved).length}
            </span>
          </div>
        </div>

        {/* Reported Content Queue */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Ulat ng Komunidad (Reported Listings)</h2>
              <p className="text-xs text-slate-500">Suriin ang mga reklamo ukol sa presyo, scam, o sakit.</p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {reports.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                Walang aktibong report sa kasalukuyan.
              </div>
            ) : (
              reports.map((rep) => (
                <div key={rep.id} className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md ${
                        rep.resolved
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-rose-100 text-rose-800"
                      }`}>
                        {rep.resolved ? "NARESOLBA" : "PENDING REVIEW"}
                      </span>
                      <span className="font-bold text-xs text-slate-900">
                        {rep.reason}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600">
                      Listing: <strong className="text-slate-800">{rep.listing?.title || rep.listing_id}</strong>
                    </p>

                    {rep.details && (
                      <p className="text-xs text-slate-500 italic">
                        &quot;{rep.details}&quot;
                      </p>
                    )}

                    <p className="text-[10px] text-slate-400">
                      Iniulat ni {rep.reporter?.full_name || "Buyer"} &bull; {rep.created_at.slice(0, 10)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {!rep.resolved && (
                      <button
                        onClick={() => handleResolveReport(rep.id)}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-xs"
                      >
                        Mark as Resolved
                      </button>
                    )}

                    <button
                      onClick={() => handleDeleteListing(rep.listing_id)}
                      className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-xl transition border border-rose-200"
                    >
                      Tanggalin ang Post
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
