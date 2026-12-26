"use client";

import React from "react";
import Link from "next/link";
import { NearvoLogo } from "./NearvoLogo";
import { KERALA_DISTRICTS } from "@/lib/locations";
import { useApp } from "./AppProvider";

export function Footer() {
  const { t, lang } = useApp();

  return (
    <footer className="bg-navy text-slate-300 mt-16">
      <div className="h-1 w-full bg-brand-gradient" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <NearvoLogo variant="dark" size={38} showTagline={true} animated={false} />
          <p className="text-sm text-slate-400 leading-relaxed">
            {lang === "ml"
              ? "കേരളത്തിലെ ഉൽപ്പന്നങ്ങളും പ്രാദേശിക സേവനങ്ങളും ഒരുമിപ്പിക്കുന്ന പ്ലാറ്റ്‌ഫോം."
              : "Kerala's hyperlocal classifieds & local services marketplace. Free for users, built for mobile."}
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3">
            {lang === "ml" ? "ജില്ലകൾ" : "Popular Districts"}
          </h4>
          <ul className="space-y-2 text-sm">
            {["kozhikode", "malappuram", "ernakulam", "thrissur", "thiruvananthapuram", "kannur"].map(
              (slug) => {
                const d = KERALA_DISTRICTS.find((x) => x.slug === slug);
                if (!d) return null;
                return (
                  <li key={slug}>
                    <Link
                      href={`/kerala/${d.slug}/used-electronics`}
                      className="hover:text-amberGold transition"
                    >
                      {lang === "ml" ? d.nameMl : d.name}
                    </Link>
                  </li>
                );
              }
            )}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3">
            {lang === "ml" ? "വേഗത്തിലുള്ള ലിങ്കുകൾ" : "Quick Links"}
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/post-ad" className="hover:text-magenta transition">
                {t.postFreeAd}
              </Link>
            </li>
            <li>
              <Link href="/kerala/malappuram/used-electronics" className="hover:text-magenta transition">
                {lang === "ml" ? "മലപ്പുറം ഇലക്ട്രോണിക്സ്" : "Electronics in Malappuram"}
              </Link>
            </li>
            <li>
              <Link href="/kerala/ernakulam/home-nurse" className="hover:text-magenta transition">
                {lang === "ml" ? "എറണാകുളം ഹോം നഴ്സ്" : "Home Nurses in Ernakulam"}
              </Link>
            </li>
            <li>
              <Link href="/kerala/kozhikode/tuition" className="hover:text-magenta transition">
                {lang === "ml" ? "കോഴിക്കോട് ട്യൂഷൻ" : "Tuition in Kozhikode"}
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-magenta transition">
                {t.signIn}
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-electricPurple transition">
                {t.adminPortal}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3">
            {lang === "ml" ? "പരസ്യം ചെയ്യുക" : "Advertise With Us"}
          </h4>
          <p className="text-sm text-slate-400 mb-4">
            {lang === "ml"
              ? "നിങ്ങളുടെ ഷോപ്പ് കേരളത്തിലെ പ്രാദേശിക ഉപഭോക്താക്കളിലേക്ക് എത്തിക്കുക."
              : "Promote your shop directly to local buyers across Kerala."}
          </p>
          <Link
            href="/post-ad"
            className="inline-block bg-sunsetOrange hover:bg-amberGold hover:text-navy text-white text-sm font-bold px-5 py-2.5 rounded-full transition"
          >
            {t.postFreeAd}
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Nearvo (nearvo.in) · {t.tagline}
      </div>
    </footer>
  );
}
