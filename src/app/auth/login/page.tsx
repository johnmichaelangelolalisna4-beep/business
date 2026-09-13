"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, UserCheck, ShieldCheck, Check } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  const handleQuickDemoLogin = (role: "seller" | "buyer" | "admin") => {
    if (role === "admin") {
      router.push("/admin");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-card space-y-6">
        <div className="text-center space-y-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon-192x192.png" alt="BaboyHub" className="w-14 h-14 mx-auto rounded-2xl shadow-md" />
          <h1 className="text-2xl font-black text-slate-900">Mag-login sa BaboyHub</h1>
          <p className="text-xs text-slate-500">
            Pamahalaan ang iyong mga post ng baboy at sumagot sa mga buyers.
          </p>
        </div>

        {/* Quick Demo Switcher */}
        <div className="bg-brand-50/70 p-4 rounded-2xl border border-brand-200 space-y-2.5">
          <p className="text-[11px] font-bold text-brand-900 uppercase tracking-wider text-center">
            Pabilisin ang Pagsubok (One-Click Demo Roles):
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin("seller")}
              className="p-2 bg-white hover:bg-brand-100 rounded-xl text-xs font-bold text-brand-800 border border-brand-200 shadow-xs transition text-center"
            >
              Seller
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin("buyer")}
              className="p-2 bg-white hover:bg-brand-100 rounded-xl text-xs font-bold text-slate-700 border border-brand-200 shadow-xs transition text-center"
            >
              Buyer
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin("admin")}
              className="p-2 bg-white hover:bg-brand-100 rounded-xl text-xs font-bold text-amber-800 border border-brand-200 shadow-xs transition text-center"
            >
              Admin
            </button>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-xs sm:text-sm">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cardo@santosfarm.ph"
                className="w-full pl-10 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition shadow-md shadow-brand-600/20 active:scale-98 text-xs sm:text-sm"
          >
            <span>Mag-login</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-slate-500">
          Wala pang account?{" "}
          <Link href="/auth/register" className="text-brand-700 font-bold hover:underline">
            Mag-rehistro dito (Libre)
          </Link>
        </p>
      </div>
    </div>
  );
}
