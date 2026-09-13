"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import dynamic from "next/dynamic";
import { Listing } from "@/lib/types";
import { formatCurrency, formatWeight } from "@/lib/utils";
import { MapPin, CheckCircle2, PhoneCall, Syringe } from "lucide-react";
import { ModalLoadingFallback } from "./ListingSkeletons";

// React Lazy Load ContactModal on demand
const ContactModal = dynamic(
  () => import("./ContactModal").then((mod) => mod.ContactModal),
  {
    ssr: false,
    loading: () => <ModalLoadingFallback />,
  }
);

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const [showContactModal, setShowContactModal] = useState(false);
  const primaryImage = listing.images[0] || "/images/pigs/landrace-piglets.jpg";

  const getFriendlyCategory = (cat: string) => {
    switch (cat) {
      case "piglet":
        return { label: "Biik (Piglet)", color: "bg-emerald-50 text-emerald-800 border-emerald-200" };
      case "fattener":
        return { label: "Pang-katay (Fattener)", color: "bg-blue-50 text-blue-800 border-blue-200" };
      case "breeder":
      case "sow":
      case "boar":
        return { label: "Palahian (Breeder)", color: "bg-purple-50 text-purple-800 border-purple-200" };
      default:
        return { label: "Baboy", color: "bg-slate-50 text-slate-800 border-slate-200" };
    }
  };

  const badge = getFriendlyCategory(listing.category);
  const detailUrl = `/listings/${listing.slug}`;

  return (
    <>
      <div className="bg-white rounded-3xl border border-slate-200/90 hover:border-emerald-500/60 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col overflow-hidden group">
        {/* Photo Container */}
        <Link href={detailUrl} className="relative block aspect-[4/3] bg-slate-100 overflow-hidden">
          <Image
            src={primaryImage}
            alt={listing.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          {/* Simple category badge */}
          <div className="absolute top-3 left-3 z-10">
            <span className={`text-xs font-bold px-3 py-1 rounded-full border shadow-sm backdrop-blur-md ${badge.color}`}>
              {badge.label}
            </span>
          </div>

          {/* Quantity badge if multiple */}
          {listing.quantity > 1 && (
            <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-xl">
              {listing.quantity} heads available
            </div>
          )}
        </Link>

        {/* Minimalist Card Body */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            {/* Clear Big Price */}
            <div className="flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-black text-emerald-800 tracking-tight">
                {formatCurrency(listing.price)}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {listing.negotiable ? "Pwede tawaran" : "Tapat na presyo"}
              </span>
            </div>

            {/* Title */}
            <Link href={detailUrl} className="block group-hover:text-emerald-800 transition">
              <h3 className="font-bold text-slate-900 text-base sm:text-lg line-clamp-2 leading-snug">
                {listing.title}
              </h3>
            </Link>

            {/* Minimal Essential Reassurances */}
            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-xl">
                <Syringe className="w-3.5 h-3.5 text-emerald-600" />
                {listing.is_vaccinated ? "May Bakuna" : "Malusog"}
              </span>

              <span className="inline-flex items-center gap-1 font-semibold text-slate-600 bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-xl">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {listing.city}, {listing.province}
              </span>
            </div>

            {/* Seller info */}
            <div className="pt-2 flex items-center gap-2 text-xs text-slate-600">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] flex items-center justify-center shrink-0">
                {listing.seller?.full_name?.charAt(0) || "S"}
              </div>
              <span className="font-bold text-slate-800 truncate">
                {listing.seller?.full_name || "Hog Raiser"}
              </span>
              {listing.seller?.is_verified && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              )}
            </div>
          </div>

          {/* Big, Easy-to-Tap Button for Parents */}
          <button
            onClick={() => setShowContactModal(true)}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 active:scale-[0.98] text-white font-extrabold text-sm rounded-2xl shadow-md shadow-emerald-700/20 hover:shadow-lg transition-all"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Tawagan o I-text ang Seller</span>
          </button>
        </div>
      </div>

      {/* Lazy Loaded Contact Modal */}
      {showContactModal && (
        <ContactModal
          listing={listing}
          onClose={() => setShowContactModal(false)}
        />
      )}
    </>
  );
}
