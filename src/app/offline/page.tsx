"use client";

import Link from "next/link";
import { WifiOff, RefreshCw, Home, PhoneCall } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-md w-full text-center bg-white p-8 rounded-2xl shadow-card border border-slate-100">
        <div className="w-20 h-20 mx-auto mb-6 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 border border-amber-200">
          <WifiOff className="w-10 h-10" />
        </div>

        <h1 className="text-2xl font-black text-slate-900 mb-2">
          Walang Koneksyon sa Internet
        </h1>
        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
          Mukhang mahina o naputol ang iyong mobile data / signal. Karaniwan ito sa ilang mga probinsya o sakahan. Pakisuri ang iyong koneksyon o subukang i-refresh ang pahina.
        </p>

        <div className="bg-emerald-50 rounded-xl p-4 mb-6 text-left border border-emerald-100">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1 flex items-center gap-1.5">
            <PhoneCall className="w-4 h-4" /> Tip para sa mga Mamimili
          </h2>
          <p className="text-xs text-emerald-700">
            Kung nakatawag o naka-SMS ka na sa nagtitinda bago mawalan ng signal, maaari mo pa ring gamitin ang regular na cellphone call o text gamit ang iyong mobile sim!
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => window.location.reload()}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-brand-700 hover:bg-brand-800 text-white font-semibold rounded-xl transition shadow-sm"
          >
            <RefreshCw className="w-4 h-4" /> Subukang Muli (Reload)
          </button>

          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition"
          >
            <Home className="w-4 h-4" /> Bumalik sa Home Feed
          </Link>
        </div>
      </div>
    </div>
  );
}
