"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, PlusCircle, ShieldCheck, User, Globe } from "lucide-react";
import { NearvoLogo } from "./NearvoLogo";
import { useApp } from "./AppProvider";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t, currentUser } = useApp();

  const toggleLang = () => setLang(lang === "en" ? "ml" : "en");

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <Link href="/" className="hover:opacity-95 transition shrink-0">
          <NearvoLogo variant="light" size={34} showTagline={true} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5 text-sm font-semibold text-navy">
          <Link href="/kerala/kozhikode/used-electronics" className="hover:text-magenta transition">
            {t.classifieds}
          </Link>
          <Link href="/kerala/ernakulam/home-nurse" className="hover:text-magenta transition">
            {t.localServices}
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-electricPurple transition"
          >
            <ShieldCheck className="w-4 h-4" />
            {t.adminPortal}
          </Link>

          {/* Language Toggle EN | മലയാളം */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language between English and Malayalam"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-slate-200 hover:border-magenta text-xs font-bold text-navy transition"
          >
            <Globe className="w-3.5 h-3.5 text-electricPurple" />
            <span className={lang === "en" ? "text-magenta" : "text-slate-400"}>EN</span>
            <span className="text-slate-300">|</span>
            <span className={lang === "ml" ? "text-magenta" : "text-slate-400"}>മലയാളം</span>
          </button>

          <Link
            href={currentUser ? "/profile" : "/login"}
            className="inline-flex items-center gap-1.5 text-navy hover:text-brightBlue transition"
          >
            <User className="w-4 h-4" />
            {currentUser ? t.myProfile : t.signIn}
          </Link>

          <Link
            href="/post-ad"
            className="inline-flex items-center gap-1.5 bg-magenta hover:bg-electricPurple text-white px-4 py-2 rounded-full shadow-md shadow-magenta/20 transition font-semibold"
          >
            <PlusCircle className="w-4 h-4" />
            {t.postFreeAd}
          </Link>
        </nav>

        {/* Mobile Compact Actions (fits cleanly at 360px) */}
        <div className="flex md:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="px-2 py-1.5 rounded-full border border-slate-200 text-[11px] font-bold text-navy hover:border-magenta transition shrink-0"
          >
            {lang === "en" ? "മല" : "EN"}
          </button>
          <Link
            href="/post-ad"
            className="inline-flex items-center gap-1 bg-magenta text-white px-2.5 py-1.5 rounded-full text-[11px] font-bold shadow-sm shrink-0"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            {lang === "en" ? "Post" : "ഇടുക"}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg text-navy hover:bg-slate-100"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2.5 shadow-lg">
          <Link
            href="/kerala/kozhikode/used-electronics"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-navy"
          >
            {t.classifieds}
          </Link>
          <Link
            href="/kerala/ernakulam/home-nurse"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-navy"
          >
            {t.localServices}
          </Link>
          <Link
            href={currentUser ? "/profile" : "/login"}
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-navy"
          >
            {currentUser ? `${t.myProfile} (${currentUser.name})` : t.signIn}
          </Link>
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-electricPurple"
          >
            {t.adminPortal}
          </Link>
          <button
            type="button"
            onClick={() => {
              toggleLang();
              setMobileOpen(false);
            }}
            className="flex items-center gap-2 py-2 text-sm font-semibold text-slate-700"
          >
            <Globe className="w-4 h-4 text-electricPurple" />
            {lang === "en" ? "മലയാളം (Malayalam)" : "English"}
          </button>
          <Link
            href="/post-ad"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full bg-magenta text-white py-2.5 rounded-full font-semibold"
          >
            <PlusCircle className="w-4 h-4" />
            {t.postFreeAd}
          </Link>
        </div>
      )}
    </header>
  );
}
