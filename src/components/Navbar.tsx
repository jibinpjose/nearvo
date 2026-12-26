"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, PlusCircle, ShieldCheck, User } from "lucide-react";
import { NearvoLogo } from "./NearvoLogo";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="hover:opacity-95 transition">
          <NearvoLogo variant="light" size={38} showTagline={true} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-navy">
          <Link href="/kozhikode/used-electronics" className="hover:text-magenta transition">
            Classifieds
          </Link>
          <Link href="/kochi/home-nurse" className="hover:text-magenta transition">
            Local Services
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-electricPurple transition"
          >
            <ShieldCheck className="w-4 h-4" />
            Admin Portal
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-navy hover:text-brightBlue transition"
          >
            <User className="w-4 h-4" />
            Sign In
          </Link>
          <Link
            href="/post-ad"
            className="inline-flex items-center gap-2 bg-magenta hover:bg-electricPurple text-white px-4 py-2 rounded-full shadow-md shadow-magenta/20 transition font-semibold"
          >
            <PlusCircle className="w-4 h-4" />
            Post Free Ad
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-navy hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 shadow-lg">
          <Link
            href="/kozhikode/used-electronics"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-navy"
          >
            Classifieds
          </Link>
          <Link
            href="/kochi/home-nurse"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-navy"
          >
            Local Services
          </Link>
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-electricPurple"
          >
            Admin Portal
          </Link>
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="block py-2 font-semibold text-navy"
          >
            Sign In
          </Link>
          <Link
            href="/post-ad"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full bg-magenta text-white py-2.5 rounded-full font-semibold"
          >
            <PlusCircle className="w-4 h-4" />
            Post Free Ad
          </Link>
        </div>
      )}
    </header>
  );
}
