"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Plus, MessageSquare, LayoutDashboard } from "lucide-react";

export function MobileBottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Hanapin", href: "/#listings", icon: Search },
    { label: "Ibenta", href: "/dashboard/listings/new", icon: Plus, isPrimary: true },
    { label: "Mensahe", href: "/messages", icon: MessageSquare },
    { label: "Account", href: "/dashboard", icon: LayoutDashboard },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-2 pt-1.5 safe-area-bottom"
    >
      <div className="grid grid-cols-5 items-center gap-1 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : item.href !== "/#listings" && pathname.startsWith(item.href);

          if (item.isPrimary) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white transition-colors duration-150 px-2 py-1.5"
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] font-semibold leading-none">{item.label}</span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-1.5 transition-colors duration-150 ${
                isActive
                  ? "text-brand-700 bg-brand-50/70 font-semibold"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50 font-medium"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${isActive ? "text-brand-700" : "text-slate-400"}`}
                aria-hidden="true"
              />
              <span className="text-[11px] leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
