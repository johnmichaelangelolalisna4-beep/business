"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [farmName, setFarmName] = useState("");
  const [location, setLocation] = useState("Lipa City, Batangas");
  const [role, setRole] = useState<"seller" | "buyer">("seller");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  const inputClass =
    "w-full h-11 px-3.5 text-sm bg-[#FAFAFA] hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-lg focus:border-brand-700 focus:ring-0 text-slate-900 placeholder:text-slate-400 transition-colors duration-150";

  return (
    <div className="min-h-[85vh] bg-[#FAFAFA] flex items-center justify-center p-4 py-10 sm:py-14">
      <div className="max-w-lg w-full bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-6">
        <div className="space-y-2">
          <div className="w-11 h-11 rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/icon-192x192.png"
              alt="BaboyHub"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 tracking-[-0.02em]">
            Gumawa ng BaboyHub Account
          </h1>
          <p className="text-sm text-slate-500">
            Maging bahagi ng direktang komunidad ng hog raisers at mamimili sa Pilipinas.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          {/* Role Choice */}
          <div>
            <span className="block text-sm font-semibold text-slate-800 mb-1.5">
              Ikaw ba ay:
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <label
                className={`min-h-[44px] px-3 py-2.5 rounded-lg border flex items-center justify-center text-sm font-semibold cursor-pointer transition-colors duration-150 ${
                  role === "seller"
                    ? "border-brand-700 bg-brand-50 text-brand-800"
                    : "border-slate-200 bg-[#FAFAFA] text-slate-600 hover:bg-slate-100"
                }`}
              >
                <input
                  type="radio"
                  name="user_role"
                  value="seller"
                  checked={role === "seller"}
                  onChange={() => setRole("seller")}
                  className="sr-only"
                />
                <span>Hog Raiser / Seller</span>
              </label>

              <label
                className={`min-h-[44px] px-3 py-2.5 rounded-lg border flex items-center justify-center text-sm font-semibold cursor-pointer transition-colors duration-150 ${
                  role === "buyer"
                    ? "border-brand-700 bg-brand-50 text-brand-800"
                    : "border-slate-200 bg-[#FAFAFA] text-slate-600 hover:bg-slate-100"
                }`}
              >
                <input
                  type="radio"
                  name="user_role"
                  value="buyer"
                  checked={role === "buyer"}
                  onChange={() => setRole("buyer")}
                  className="sr-only"
                />
                <span>Mamimili / Buyer</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="reg-name"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Buong Pangalan
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Hal. Cardo Santos"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="reg-phone"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Cellphone Number
              </label>
              <input
                id="reg-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0917 123 4567"
                className={`${inputClass} tabular-nums`}
              />
            </div>
          </div>

          {role === "seller" && (
            <div>
              <label
                htmlFor="reg-farm"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Pangalan ng Farm o Kulungan
              </label>
              <input
                id="reg-farm"
                type="text"
                value={farmName}
                onChange={(e) => setFarmName(e.target.value)}
                placeholder="Hal. Santos Backyard Swine Farm"
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label
              htmlFor="reg-location"
              className="block text-sm font-semibold text-slate-800 mb-1.5"
            >
              Lokasyon (Lungsod / Probinsya)
            </label>
            <input
              id="reg-location"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Hal. Lipa City, Batangas"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="reg-email"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sample@email.ph"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold rounded-lg transition-colors duration-150 mt-2"
          >
            <span>Gumawa ng Account</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 pt-2 border-t border-slate-100">
          May account ka na?{" "}
          <Link
            href="/auth/login"
            className="text-brand-700 font-semibold hover:underline"
          >
            Mag-login dito
          </Link>
        </p>
      </div>
    </div>
  );
}
