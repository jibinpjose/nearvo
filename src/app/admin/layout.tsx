"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ListChecks, Megaphone, ArrowLeft } from "lucide-react";
import { NearvoLogo } from "@/components/NearvoLogo";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/listings", label: "Moderate Listings", icon: ListChecks },
  { href: "/admin/shop-ads", label: "Paid Shop Ads", icon: Megaphone },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex bg-[#f4f6fb]">
      {/* Deep Navy Sidebar (#040D33) */}
      <aside className="w-64 bg-navy text-white hidden md:flex flex-col justify-between p-6 shrink-0">
        <div>
          <Link href="/" className="block mb-8">
            <NearvoLogo variant="dark" size={34} animated={false} />
            <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded bg-electricPurple/40 text-amberGold">
              Admin Portal
            </span>
          </Link>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                    active
                      ? "bg-magenta text-white shadow-lg shadow-magenta/25"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white pt-6 border-t border-white/10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Live Website
        </Link>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
          <h2 className="font-bold text-navy">Nearvo Control Center</h2>
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-limeGreen" />
            <span className="text-xs font-semibold text-slate-600">Kerala Region · Live</span>
          </div>
        </header>
        <main className="p-6 md:p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}
