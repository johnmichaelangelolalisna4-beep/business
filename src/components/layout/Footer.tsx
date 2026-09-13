import Link from "next/link";
import { ShieldCheck, HeartHandshake, PhoneCall, Award } from "lucide-react";

export function Footer() {
  const regions = [
    { name: "Batangas", slug: "batangas", desc: "Pusod ng Hog Industry sa Calabarzon" },
    { name: "Bulacan", slug: "bulacan", desc: "Sentro ng Commercial Swine Farms sa Central Luzon" },
    { name: "Cebu", slug: "cebu", desc: "Kabisera ng Lechon at Native Pig Farming sa Visayas" },
    { name: "Davao del Sur", slug: "davao", desc: "Genetics & Breeder Farms sa Mindanao" },
    { name: "Pampanga", slug: "pampanga", desc: "Processed Meat & Livestock Hub" },
    { name: "Bukidnon", slug: "bukidnon", desc: "Highland Free-Range & Organic Piggery" },
    { name: "Iloilo", slug: "iloilo", desc: "Western Visayas Hog Trade & Piglets" },
    { name: "Camarines Sur", slug: "bicol", desc: "Bicol Region Native & Commercial Swine" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-24 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Badges Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-slate-800 text-center md:text-left">
          <div className="flex items-start gap-3.5 bg-slate-800/60 p-4 rounded-2xl border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Ligtas na Kalakalan</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Direktang makipag-ugnayan sa verified hog raisers. Humingi ng Veterinary Health Certificate (VHC) bago ibiyahe.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-slate-800/60 p-4 rounded-2xl border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-harvest-500/20 text-harvest-400 flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Direktang Tawag o SMS</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Walang middleman fee. Tawagan o i-text agad ang nagmamay-ari ng babuyan gamit ang regular cellphone number.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-slate-800/60 p-4 rounded-2xl border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Magagandang Lahi</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Pumili sa Landrace, Large White, Duroc, Pietrain, at masasarap na native Baboy Kalan / Baboy Damo.
              </p>
            </div>
          </div>
        </div>

        {/* SEO Local Landing Pages Section */}
        <div id="regions" className="py-8 border-b border-slate-800">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4 flex items-center gap-2">
            <span>Baboy at Biik for Sale ayon sa Probinsya (Local SEO)</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {regions.map((reg) => (
              <Link
                key={reg.slug}
                href={`/pigs-for-sale/${reg.slug}`}
                className="group p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 border border-slate-800 hover:border-brand-500/40 transition"
              >
                <span className="text-xs font-bold text-white group-hover:text-brand-400 transition block">
                  Baboy for sale sa {reg.name} &rarr;
                </span>
                <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                  {reg.desc}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/icon-192x192.png" alt="BaboyHub" className="w-5 h-5 rounded-md" />
            <span>&copy; {new Date().getFullYear()} BaboyHub Philippines. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-slate-300">Home</Link>
            <Link href="/dashboard/listings/new" className="hover:text-slate-300">Mag-post ng Ad</Link>
            <Link href="/dashboard" className="hover:text-slate-300">Dashboard</Link>
            <Link href="/admin" className="hover:text-slate-300">Moderation</Link>
            <Link href="/offline" className="hover:text-slate-300">Offline Shell</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
