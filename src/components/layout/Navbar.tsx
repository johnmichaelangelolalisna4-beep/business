"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  ShieldCheck,
  MapPin,
  User,
  Menu,
  X,
  ShieldAlert,
  MessageSquare,
} from "lucide-react";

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
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      {/* Biosecurity utility bar */}
      <div className="bg-[#0F172A] text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
          <p className="leading-snug">
            <span className="font-semibold text-white">BaboyHub Pilipinas:</span>{" "}
            Direktang bentahan mula sa lokal na hog raisers. Laging humingi ng Veterinary Health Certificate (VHC).
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Brand wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group rounded-lg focus-visible:outline-offset-4"
          >
            <div className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icons/icon-192x192.png"
                alt="BaboyHub"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold tracking-[-0.02em] text-slate-900 group-hover:text-brand-700 transition-colors duration-150">
                  Baboy<span className="text-brand-700">Hub</span>
                </span>
                <span className="text-[11px] font-medium text-slate-500 border border-slate-200 bg-slate-50 px-1.5 py-0.5 rounded">
                  PH
                </span>
              </div>
              <span className="text-[11px] text-slate-500 hidden sm:block leading-none mt-0.5">
                Livestock Marketplace
              </span>
            </div>
          </Link>

          {/* Desktop search bar */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="hidden md:flex flex-1 max-w-md items-center relative"
          >
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Maghanap ng biik, lahi, o probinsya..."
              aria-label="Maghanap ng baboy"
              className="w-full h-11 pl-10 pr-24 text-sm bg-[#FAFAFA] hover:bg-slate-100/70 focus:bg-white text-slate-900 placeholder:text-slate-400 rounded-lg border border-slate-200 focus:border-brand-700 focus:ring-0 transition-colors duration-150"
            />
            <button
              type="submit"
              className="absolute right-1.5 h-8 px-3.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-md transition-colors duration-150"
            >
              Hanapin
            </button>
          </form>

          {/* Desktop actions: Ghost -> Secondary -> Primary */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-2">
            <Link
              href="/#regions"
              className="h-10 px-3 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center gap-1.5 transition-colors duration-150"
            >
              <MapPin className="w-4 h-4 text-slate-400" aria-hidden="true" />
              <span>Mga Probinsya</span>
            </Link>

            <Link
              href="/dashboard"
              className="h-10 px-3.5 rounded-lg text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 inline-flex items-center gap-1.5 transition-colors duration-150"
            >
              <User className="w-4 h-4 text-slate-500" aria-hidden="true" />
              <span>Aking Post</span>
            </Link>

            <Link
              href="/dashboard/listings/new"
              className="h-10 px-4 rounded-lg text-sm font-semibold text-white bg-brand-700 hover:bg-brand-800 inline-flex items-center gap-1.5 transition-colors duration-150"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Magbenta</span>
            </Link>
          </nav>

          {/* Mobile 44px touch targets */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors duration-150"
              aria-label="Buksan ang paghahanap at menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile collapsed drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 space-y-4">
            <form onSubmit={handleSearchSubmit} role="search" className="relative flex gap-2">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Maghanap ng biik, lahi, probinsya..."
                  className="w-full h-11 pl-10 pr-3 text-sm bg-[#FAFAFA] text-slate-900 placeholder:text-slate-400 rounded-lg border border-slate-200 focus:bg-white focus:border-brand-700 focus:ring-0"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="h-11 px-4 bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold rounded-lg transition-colors duration-150 shrink-0"
              >
                Hanapin
              </button>
            </form>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#FAFAFA] border border-slate-200 text-slate-800 text-sm font-medium hover:bg-slate-100 transition-colors duration-150"
              >
                <User className="w-4 h-4 text-brand-700 shrink-0" />
                <span>Dashboard</span>
              </Link>
              <Link
                href="/messages"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#FAFAFA] border border-slate-200 text-slate-800 text-sm font-medium hover:bg-slate-100 transition-colors duration-150"
              >
                <MessageSquare className="w-4 h-4 text-brand-700 shrink-0" />
                <span>Mensahe</span>
              </Link>
              <Link
                href="/#regions"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#FAFAFA] border border-slate-200 text-slate-800 text-sm font-medium hover:bg-slate-100 transition-colors duration-150"
              >
                <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                <span>Probinsya</span>
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#FAFAFA] border border-slate-200 text-slate-800 text-sm font-medium hover:bg-slate-100 transition-colors duration-150"
              >
                <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0" />
                <span>Admin Panel</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
