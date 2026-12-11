"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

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
    <div className="min-h-[85vh] bg-[#FAFAFA] flex items-center justify-center p-4 py-10 sm:py-14">
      <div className="max-w-4xl w-full bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Context Panel */}
        <div className="md:col-span-5 bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className="w-11 h-11 rounded-xl border border-slate-700 overflow-hidden bg-slate-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/icons/icon-192x192.png"
                alt="BaboyHub"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-white">
                Direktang Kalakalan ng Baboy
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Pamahalaan ang iyong mga post ng biik at fatteners, at sagutin agad ang mga mamimili sa inyong probinsya.
              </p>
            </div>
          </div>

          <ul className="space-y-3 text-xs text-slate-300 border-t border-slate-800 pt-5">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Libreng mag-post ng mga alagang baboy</span>
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Verified raiser profiles at biosecurity reminders</span>
            </li>
          </ul>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-bold text-slate-900 tracking-[-0.02em]">
              Mag-login sa BaboyHub
            </h1>
            <p className="text-sm text-slate-500">
              Ilagay ang iyong email at password upang magpatuloy.
            </p>
          </div>

          {/* Quick Demo Switcher */}
          <div className="bg-[#FAFAFA] p-4 rounded-xl border border-slate-200 space-y-2.5">
            <p className="text-xs font-semibold text-slate-600">
              One-Click Demo Access
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemoLogin("seller")}
                className="min-h-[44px] px-3 bg-white hover:bg-brand-50 hover:border-brand-300 rounded-lg text-xs font-semibold text-slate-800 border border-slate-200 transition-colors duration-150"
              >
                Seller
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin("buyer")}
                className="min-h-[44px] px-3 bg-white hover:bg-brand-50 hover:border-brand-300 rounded-lg text-xs font-semibold text-slate-800 border border-slate-200 transition-colors duration-150"
              >
                Buyer
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin("admin")}
                className="min-h-[44px] px-3 bg-white hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-800 border border-slate-200 transition-colors duration-150"
              >
                Admin
              </button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cardo@santosfarm.ph"
                  className="w-full h-11 pl-10 pr-3.5 text-sm bg-[#FAFAFA] focus:bg-white border border-slate-200 rounded-lg focus:border-brand-700 focus:ring-0 text-slate-900 transition-colors duration-150"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 pl-10 pr-3.5 text-sm bg-[#FAFAFA] focus:bg-white border border-slate-200 rounded-lg focus:border-brand-700 focus:ring-0 text-slate-900 transition-colors duration-150"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold rounded-lg transition-colors duration-150"
            >
              <span>Mag-login</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 pt-2 border-t border-slate-100">
            Wala pang account?{" "}
            <Link
              href="/auth/register"
              className="text-brand-700 font-semibold hover:underline"
            >
              Mag-rehistro nang libre
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
