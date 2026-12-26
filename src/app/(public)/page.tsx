import React from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Smartphone,
  Car,
  Bike,
  HeartPulse,
  Utensils,
  Navigation,
  Wrench,
  GraduationCap,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { KERALA_CITIES, CATEGORIES, MOCK_LISTINGS, MOCK_SHOP_ADS } from "@/lib/data";
import { ListingCard } from "@/components/ListingCard";

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="w-6 h-6 text-brightBlue" />,
  Car: <Car className="w-6 h-6 text-sunsetOrange" />,
  Bike: <Bike className="w-6 h-6 text-electricPurple" />,
  MapPin: <MapPin className="w-6 h-6 text-limeGreen" />,
  HeartPulse: <HeartPulse className="w-6 h-6 text-magenta" />,
  Utensils: <Utensils className="w-6 h-6 text-sunsetOrange" />,
  Navigation: <Navigation className="w-6 h-6 text-brightBlue" />,
  Wrench: <Wrench className="w-6 h-6 text-electricPurple" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-amberGold" />,
};

export default function HomePage() {
  const approvedListings = MOCK_LISTINGS.filter((l) => l.status === "approved");

  return (
    <div>
      {/* Hero Section (Deep Navy #040D33 + Official Brand Gradient Accent) */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 bg-brand-gradient opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-amberGold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Now Launching Across Kerala
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
            Everything Nearby.{" "}
            <span className="text-transparent bg-clip-text bg-brand-gradient">
              All in One Place.
            </span>
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
            Buy &amp; sell used electronics, cars, bikes, plots, or hire trusted local service
            providers—home nurses, cooks, drivers, plumbers &amp; tutors near you.
          </p>

          {/* Search Bar */}
          <form
            action="/kozhikode/used-electronics"
            className="mt-8 max-w-3xl mx-auto bg-white rounded-2xl p-2 shadow-2xl flex flex-col sm:flex-row gap-2"
          >
            <div className="flex items-center gap-2 px-3 py-2 sm:w-48 border-b sm:border-b-0 sm:border-r border-slate-200">
              <MapPin className="w-5 h-5 text-sunsetOrange shrink-0" />
              <select
                aria-label="Select City"
                className="w-full bg-transparent text-navy font-semibold text-sm focus:outline-none"
                defaultValue="Kozhikode"
              >
                {KERALA_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 flex-1">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Search iPhone, Swift, home nurse, plumber..."
                className="w-full bg-transparent text-navy text-sm focus:outline-none placeholder:text-slate-400"
              />
            </div>
            <button
              type="submit"
              className="bg-magenta hover:bg-electricPurple text-white font-bold px-7 py-3 rounded-xl transition shadow-md"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Browse Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-navy">
              Explore Categories
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Classifieds and trusted hyperlocal services across Kerala
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/kozhikode/${cat.slug}`}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-magenta/50 hover:shadow-lg transition group flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 group-hover:scale-110 transition flex items-center justify-center">
                {iconMap[cat.icon]}
              </div>
              <div>
                <h3 className="font-bold text-sm text-navy group-hover:text-magenta transition">
                  {cat.name}
                </h3>
                <span className="text-[11px] font-medium text-slate-400">
                  {cat.group}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Sponsored Local Shop Ads */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MOCK_SHOP_ADS.map((ad) => (
            <div
              key={ad.id}
              className="rounded-2xl p-6 bg-gradient-to-r from-navy to-electricPurple text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amberGold">
                  Sponsored Shop · {ad.city}
                </span>
                <h3 className="text-xl font-extrabold mt-1">{ad.shopName}</h3>
                <p className="text-xs text-slate-200 mt-1 max-w-md">{ad.tagline}</p>
              </div>
              <Link
                href={ad.targetUrl}
                className="inline-flex items-center gap-1.5 bg-white text-navy hover:bg-amberGold px-4 py-2.5 rounded-full font-bold text-xs shrink-0 transition"
              >
                {ad.ctaLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Fresh Listings Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-navy">
              Fresh Recommendations Near You
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Recently posted classifieds and verified local service providers
            </p>
          </div>
          <Link
            href="/post-ad"
            className="text-sm font-bold text-magenta hover:text-electricPurple transition hidden sm:inline-flex items-center gap-1"
          >
            Post your listing free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {approvedListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>
    </div>
  );
}
