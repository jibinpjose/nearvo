import React from "react";
import Link from "next/link";
import { NearvoLogo } from "./NearvoLogo";
import { KERALA_CITIES } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-navy text-slate-300 mt-20">
      <div className="h-1 w-full bg-brand-gradient" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <NearvoLogo variant="dark" size={40} showTagline={true} animated={false} />
          <p className="text-sm text-slate-400 leading-relaxed">
            Kerala&apos;s hyperlocal marketplace for verified classifieds and trusted local services.
            Free for users, powered by local businesses.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3">Popular Cities</h4>
          <ul className="space-y-2 text-sm">
            {KERALA_CITIES.slice(1, 7).map((city) => (
              <li key={city}>
                <Link
                  href={`/${city.toLowerCase()}/used-electronics`}
                  className="hover:text-amberGold transition"
                >
                  {city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/post-ad" className="hover:text-magenta transition">Post a Free Ad</Link></li>
            <li><Link href="/kochi/home-nurse" className="hover:text-magenta transition">Home Nurses in Kochi</Link></li>
            <li><Link href="/kozhikode/plumber" className="hover:text-magenta transition">Plumbers in Kozhikode</Link></li>
            <li><Link href="/login" className="hover:text-magenta transition">Seeker / Provider Login</Link></li>
            <li><Link href="/admin" className="hover:text-electricPurple transition">Admin Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3">Advertise With Us</h4>
          <p className="text-sm text-slate-400 mb-4">
            Promote your shop directly to local buyers across Kerala with sponsored Nearvo banners.
          </p>
          <Link
            href="/post-ad"
            className="inline-block bg-sunsetOrange hover:bg-amberGold hover:text-navy text-white text-sm font-bold px-5 py-2.5 rounded-full transition"
          >
            Promote Your Shop
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Nearvo (nearvo.in) · Everything Nearby. All in One Place.
      </div>
    </footer>
  );
}
