"use client";

import { useState } from "react";
import { Listing } from "@/lib/types";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { formatCurrency } from "@/lib/utils";
import { X, Phone, MessageSquare, Send, CheckCircle2, ShieldCheck } from "lucide-react";

interface ContactModalProps {
  listing: Listing;
  onClose: () => void;
}

export function ContactModal({ listing, onClose }: ContactModalProps) {
  const seller = listing.seller;
  const phoneNumber = seller?.phone || "0917 842 1928";
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, "");

  const [messageText, setMessageText] = useState(
    `Magandang araw po ${seller?.full_name || ""}! Interesado po kami sa inyong baboy na "${listing.title}" (${formatCurrency(
      listing.price
    )}). Available pa po ba ito? Salamat po!`
  );
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    setIsSending(true);
    try {
      await MarketplaceService.sendMessage(
        listing.id,
        messageText,
        "buyer-1",
        listing.seller_id
      );
      setSentSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1800);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative animate-in zoom-in-95 duration-200">
        {/* Friendly Header */}
        <div className="bg-emerald-800 text-white p-5 sm:p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-emerald-200 hover:text-white rounded-full hover:bg-emerald-700/60 transition"
            aria-label="Isara"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-700 border border-emerald-500/40 flex items-center justify-center text-white font-extrabold text-xl shadow-inner">
              {seller?.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={seller.avatar_url} alt={seller.full_name} className="w-full h-full object-cover rounded-2xl" />
              ) : (
                seller?.full_name?.charAt(0) || "S"
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-base sm:text-lg font-extrabold text-white">
                  {seller?.full_name || "Hog Raiser"}
                </h3>
                {seller?.is_verified && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                )}
              </div>
              <p className="text-xs text-emerald-100 font-medium">
                {seller?.farm_name || "Lokal na Babuyan"} &bull; {listing.city}
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Listing Summary */}
          <div className="bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-100 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-emerald-900 font-bold text-xs sm:text-sm truncate">
                {listing.title}
              </p>
              <p className="text-[11px] text-emerald-700">
                📍 {listing.location}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-base sm:text-lg font-black text-emerald-800">
                {formatCurrency(listing.price)}
              </p>
            </div>
          </div>

          {/* Direct 1-Tap Buttons for Parents */}
          <div className="space-y-2.5">
            <a
              href={`tel:${cleanPhone}`}
              className="w-full flex items-center justify-center gap-2.5 py-4 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.98] text-white font-extrabold text-base shadow-md shadow-emerald-700/25 transition"
            >
              <Phone className="w-5 h-5" />
              <span>Tawagan si {seller?.full_name?.split(" ")[0] || "Seller"} ({phoneNumber})</span>
            </a>

            <a
              href={`sms:${cleanPhone}?body=${encodeURIComponent(
                `Kumusta po ${seller?.full_name || ""}! Interesado po ako sa inyong baboy sa BaboyHub: "${listing.title}" (${formatCurrency(
                  listing.price
                )}). Available pa po ba? Salamat po!`
              )}`}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-800 font-bold text-sm border border-slate-200 transition"
            >
              <MessageSquare className="w-4 h-4 text-emerald-700" />
              <span>Mag-text sa Cellphone (SMS)</span>
            </a>
          </div>

          {/* Reassuring note for parents */}
          <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200/80 text-xs text-amber-900 space-y-1">
            <p className="font-bold flex items-center gap-1.5 text-amber-950">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              Paalala para sa Pamilya:
            </p>
            <p className="text-[11px] leading-relaxed text-amber-800">
              Ugaliing personal na bisitahin at suriin ang baboy sa kulungan bago magbayad. Ligtas makipag-ugnayan kapag direktang nakakausap ang may-ari.
            </p>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="w-full py-2.5 text-xs text-slate-500 hover:text-slate-800 font-bold text-center"
          >
            Bumalik sa Marketplace
          </button>
        </div>
      </div>
    </div>
  );
}
