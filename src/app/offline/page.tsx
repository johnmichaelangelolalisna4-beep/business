"use client";

import Link from "next/link";
import { WifiOff, RefreshCw, Home, PhoneCall } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#FAFAFA] px-4 py-12">
      <div className="max-w-md w-full bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
        <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
          <WifiOff className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-slate-900 tracking-[-0.02em]">
            Walang Koneksyon sa Internet
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Mukhang mahina o naputol ang iyong mobile data. Karaniwan ito sa ilang probinsya o sakahan. Pakisuri ang iyong signal at subukan muli.
          </p>
        </div>

        <div className="bg-[#FAFAFA] rounded-xl p-4 border border-slate-200 space-y-1.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5 text-brand-700" />
            <span>Paalala para sa Mamimili</span>
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Kung nakuha mo na ang cellphone number ng nagtitinda bago mawalan ng signal, maaari kang tumawag o mag-SMS gamit ang regular mobile network.
          </p>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold rounded-lg transition-colors duration-150"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Subukang Muli</span>
          </button>

          <Link
            href="/"
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg border border-slate-200 transition-colors duration-150"
          >
            <Home className="w-4 h-4" />
            <span>Bumalik sa Home Feed</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
