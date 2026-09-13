"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { Listing, Profile } from "@/lib/types";
import { formatCurrency, formatWeight } from "@/lib/utils";
import {
  PlusCircle,
  Eye,
  CheckCircle2,
  Trash2,
  ExternalLink,
  MessageSquare,
  TrendingUp,
  PiggyBank,
  Check,
  ShieldCheck,
  MapPin,
  Phone,
} from "lucide-react";

export default function SellerDashboardPage() {
  const [myListings, setMyListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  const loadListings = async () => {
    setLoading(true);
    const data = await MarketplaceService.getMyListings("seller-1");
    setMyListings(data);
    setLoading(false);
  };

  useEffect(() => {
    loadListings();
  }, []);

  const handleStatusChange = async (id: string, status: Listing["status"]) => {
    await MarketplaceService.updateListingStatus(id, status);
    loadListings();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Sigurado ka bang nais mong tanggalin ang listing na ito?")) {
      await MarketplaceService.deleteListing(id);
      loadListings();
    }
  };

  // Metrics
  const totalViews = myListings.reduce((sum, l) => sum + (l.views_count || 0), 0);
  const totalValue = myListings.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const totalHeads = myListings.reduce((sum, l) => sum + l.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Profile & Farm Banner */}
        <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-700 border-2 border-brand-400/40 flex items-center justify-center text-white font-black text-2xl overflow-hidden shadow-inner shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80"
                alt="Mang Cardo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-white">
                  Mang Cardo Santos
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/30 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Raiser
                </span>
              </div>
              <p className="text-xs sm:text-sm text-brand-200 mt-0.5">
                Santos Family Hog Farm &bull; Lipa City, Batangas
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-300 mt-2">
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-400" /> 0917 842 1928
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Sabang, Lipa City
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Link
              href="/dashboard/listings/new"
              className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-md active:scale-95 transition"
            >
              <PlusCircle className="w-4 h-4" />
              Mag-post ng Bagong Baboy
            </Link>

            <Link
              href="/messages"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              Mensahe
            </Link>
          </div>
        </div>

        {/* Stats Summary Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold block mb-1">Aktibong Posts</span>
            <span className="text-2xl font-black text-slate-900">{myListings.length}</span>
            <span className="text-[11px] text-emerald-600 font-semibold block mt-1">
              Live sa marketplace
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold block mb-1">Kabuuang Ulo (Heads)</span>
            <span className="text-2xl font-black text-slate-900">{totalHeads}</span>
            <span className="text-[11px] text-slate-500 block mt-1">Available stocks</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold block mb-1">Kabuuang Views</span>
            <span className="text-2xl font-black text-brand-700">{totalViews}</span>
            <span className="text-[11px] text-slate-500 block mt-1">Mula sa mga buyers</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-bold block mb-1">Tinatayang Halaga</span>
            <span className="text-2xl font-black text-emerald-800">{formatCurrency(totalValue)}</span>
            <span className="text-[11px] text-slate-500 block mt-1">Inventory value</span>
          </div>
        </div>

        {/* Manage Listings Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Pamahalaan ang Aking mga Baboy</h2>
              <p className="text-xs text-slate-500">I-update ang status kapag may nag-pareserve o nabenta na.</p>
            </div>
            <Link
              href="/dashboard/listings/new"
              className="text-xs font-bold text-brand-700 hover:text-brand-800 flex items-center gap-1"
            >
              <PlusCircle className="w-3.5 h-3.5" /> Magdagdag
            </Link>
          </div>

          {loading ? (
            <div className="p-12 text-center text-xs text-slate-400">Naglo-load...</div>
          ) : myListings.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <PiggyBank className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">Wala ka pang na-post na baboy</p>
              <Link
                href="/dashboard/listings/new"
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-xs font-bold rounded-xl"
              >
                Mag-post ng Unang Baboy
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 overflow-x-auto">
              {myListings.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/80 transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-16 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                      <Image
                        src={item.images[0] || "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=400&q=80"}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/listings/${item.slug}`}
                          className="font-bold text-xs sm:text-sm text-slate-900 hover:text-brand-700 transition truncate"
                        >
                          {item.title}
                        </Link>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                        <span className="font-bold text-brand-700">{formatCurrency(item.price)}</span>
                        <span>&bull;</span>
                        <span>{formatWeight(item.weight_kg)}</span>
                        <span>&bull;</span>
                        <span>{item.quantity} heads</span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-0.5">
                          <Eye className="w-3 h-3" /> {item.views_count}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status & Actions Controls */}
                  <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                      <button
                        onClick={() => handleStatusChange(item.id, "available")}
                        className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition ${
                          item.status === "available"
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        Available
                      </button>
                      <button
                        onClick={() => handleStatusChange(item.id, "reserved")}
                        className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition ${
                          item.status === "reserved"
                            ? "bg-amber-500 text-white shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        Reserved
                      </button>
                      <button
                        onClick={() => handleStatusChange(item.id, "sold")}
                        className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition ${
                          item.status === "sold"
                            ? "bg-red-600 text-white shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        Sold
                      </button>
                    </div>

                    <Link
                      href={`/listings/${item.slug}`}
                      className="p-2 text-slate-500 hover:text-brand-700 rounded-lg hover:bg-slate-100 transition"
                      title="Tingnan ang public listing"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
                      title="Tanggalin ang post"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
