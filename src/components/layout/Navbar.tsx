"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlusCircle, Search, ShieldCheck, MapPin, User, Menu, X, ShieldAlert } from "lucide-react";

export function Navbar() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/?q=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push("/");
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm transition-all">
      {/* Top Banner: Biosecurity notice */}
      <div className="bg-brand-950 text-emerald-100 text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <ShieldAlert className="w-3.5 h-3.5 text-harvest-400 shrink-0" />
        <span>
          <strong>BaboyHub Pilipinas:</strong> Suportahan ang lokal na hog raisers. Laging humingi ng Veterinary Health Certificate (VHC)!
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Tagline */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition">
              {/* SVG icon or mark */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/icon-192x192.png" alt="BaboyHub" className="w-8 h-8 rounded-lg" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-slate-900 group-hover:text-emerald-700 transition">
                  Baboy<span className="text-emerald-700">Hub</span>
                </span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wide">
                  Pilipinas
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-semibold hidden sm:block">
                Para sa Kabuhayan at Pamilya
              </p>
            </div>
          </Link>

          {/* Search Bar - Desktop & Tablet */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-lg items-center relative"
          >
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Maghanap ng biik o baboy sa inyong bayan..."
              className="w-full pl-10 pr-24 py-2.5 text-sm bg-slate-100/90 hover:bg-slate-100 focus:bg-white text-slate-900 placeholder-slate-400 rounded-full border border-slate-200/80 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none shadow-xs"
            />
            <button
              type="submit"
              className="absolute right-1.5 px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-full transition shadow-xs"
            >
              Hanapin
            </button>
          </form>

          {/* Desktop Nav Items & Post Action */}
          <div className="hidden md:flex items-center gap-2.5">
            <Link
              href="/#regions"
              className="text-xs font-semibold text-slate-600 hover:text-emerald-700 flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-emerald-50/50 transition"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              Mga Probinsya
            </Link>

            <Link
              href="/dashboard"
              className="text-xs font-semibold text-slate-700 hover:text-emerald-700 flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 transition shadow-xs"
            >
              <User className="w-3.5 h-3.5 text-slate-500" />
              Aking Post
            </Link>

            <Link
              href="/dashboard/listings/new"
              className="flex items-center gap-2 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold rounded-2xl shadow-md shadow-emerald-700/20 transition-all transform active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Magbenta ng Baboy</span>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-1.5">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-brand-700 rounded-xl hover:bg-slate-100 transition border border-slate-200/80"
              aria-label="Toggle search and menu"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition border border-slate-200/80"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Expanded Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-100 space-y-3 animate-in fade-in duration-200">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Maghanap ng biik, baboy, lahi, probinsya..."
                className="w-full pl-10 pr-24 py-2.5 text-sm bg-slate-100 text-slate-900 placeholder-slate-400 rounded-2xl border border-slate-200 focus:bg-white focus:border-brand-500 outline-none"
                autoFocus
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 px-4 py-1.5 bg-brand-600 text-white text-xs font-bold rounded-xl shadow-xs"
              >
                Hanapin
              </button>
            </form>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 text-slate-800 text-xs font-bold hover:bg-brand-50 hover:border-brand-200 transition"
              >
                <User className="w-4 h-4 text-brand-600" />
                Seller Dashboard
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-amber-950 text-xs font-bold hover:bg-amber-100 transition"
              >
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                Admin Panel
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
