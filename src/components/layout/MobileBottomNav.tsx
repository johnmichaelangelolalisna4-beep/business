"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, PlusCircle, MessageSquare, LayoutDashboard } from "lucide-react";

export function MobileBottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Maghanap", href: "/?browse=1", icon: Search },
    { label: "Ibenta", href: "/dashboard/listings/new", icon: PlusCircle, isCenter: true },
    { label: "Mensahe", href: "/messages", icon: MessageSquare },
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/80 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-2 py-1 safe-area-bottom">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          if (item.isCenter) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center group -mt-5 relative z-10"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-600 via-brand-500 to-emerald-500 text-white flex items-center justify-center shadow-lg shadow-brand-600/35 group-active:scale-90 transition-transform duration-200 ring-4 ring-white border border-brand-400/30">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-extrabold text-brand-700 mt-1">
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center py-1.5 px-3 rounded-2xl transition-all duration-200 relative ${
                isActive ? "text-brand-700 font-bold" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? "text-brand-600 scale-110" : "text-slate-400"}`} />
              <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-brand-600 absolute bottom-0.5" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
