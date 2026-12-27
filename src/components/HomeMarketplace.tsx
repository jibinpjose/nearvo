"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  LocateFixed,
  SlidersHorizontal,
  X,
  Smartphone,
  Car,
  Bike,
  Armchair,
  HeartPulse,
  Utensils,
  Navigation,
  Wrench,
  Zap,
  GraduationCap,
  Sparkles,
  ArrowRight,
  PlusCircle,
  Loader2,
} from "lucide-react";
import { CATEGORIES, matchCategorySynonyms } from "@/lib/categories";
import { KERALA_DISTRICTS, distanceKm } from "@/lib/locations";
import { MOCK_SHOP_ADS } from "@/lib/data";
import { nearvoStore } from "@/lib/store";
import { fmt } from "@/lib/i18n";
import { ItemCondition, Listing } from "@/lib/types";
import { useApp } from "./AppProvider";
import { ListingCard } from "./ListingCard";
import { SampleBadge } from "./SampleBadge";

const iconMap: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="w-5 h-5 text-brightBlue" />,
  Car: <Car className="w-5 h-5 text-sunsetOrange" />,
  Bike: <Bike className="w-5 h-5 text-electricPurple" />,
  Armchair: <Armchair className="w-5 h-5 text-sunsetOrange" />,
  MapPin: <MapPin className="w-5 h-5 text-limeGreen" />,
  GraduationCap: <GraduationCap className="w-5 h-5 text-amberGold" />,
  Wrench: <Wrench className="w-5 h-5 text-electricPurple" />,
  Zap: <Zap className="w-5 h-5 text-amberGold" />,
  HeartPulse: <HeartPulse className="w-5 h-5 text-magenta" />,
  Utensils: <Utensils className="w-5 h-5 text-sunsetOrange" />,
  Navigation: <Navigation className="w-5 h-5 text-brightBlue" />,
};

type SortOption = "nearest" | "price_asc" | "price_desc" | "newest";

export function HomeMarketplace() {
  const {
    lang,
    t,
    userLocation,
    setDistrictLocation,
    detectLocation,
    locating,
    locationError,
  } = useApp();

  const [listings, setListings] = useState<Listing[]>([]);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("nearest");
  const [maxDistance, setMaxDistance] = useState<number>(0); // 0 = any
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [condition, setCondition] = useState<"" | ItemCondition>("");
  const [postedWithin, setPostedWithin] = useState<number>(0); // days, 0 = any
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setListings(nearvoStore.getActiveListings());
    if (typeof window !== "undefined") {
      const qParam = new URLSearchParams(window.location.search).get("q");
      if (qParam) setQuery(qParam);
    }
  }, []);

  const hasActiveFilters =
    selectedCategory !== "all" ||
    maxDistance > 0 ||
    minPrice !== "" ||
    maxPrice !== "" ||
    condition !== "" ||
    postedWithin > 0 ||
    query.trim() !== "";

  const clearAllFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setMaxDistance(0);
    setMinPrice("");
    setMaxPrice("");
    setCondition("");
    setPostedWithin(0);
    setSortBy("nearest");
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const synonymCats = q ? matchCategorySynonyms(q) : [];
    const minP = minPrice !== "" ? Number(minPrice) : null;
    const maxP = maxPrice !== "" ? Number(maxPrice) : null;
    const now = Date.now();

    const enriched = listings.map((item) => {
      const dist = userLocation
        ? distanceKm(userLocation.lat, userLocation.lng, item.lat, item.lng)
        : undefined;
      return { item, dist };
    });

    const baseFiltered = enriched.filter(({ item, dist }) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (maxDistance > 0 && typeof dist === "number" && dist > maxDistance) return false;
      if (minP !== null && !Number.isNaN(minP) && item.price < minP) return false;
      if (maxP !== null && !Number.isNaN(maxP) && item.price > maxP) return false;
      if (condition && item.condition !== condition) return false;

      if (postedWithin > 0) {
        const ageDays = (now - new Date(item.createdAtIso).getTime()) / 86400000;
        if (ageDays > postedWithin) return false;
      }

      return true;
    });

    const filtered = !q
      ? baseFiltered
      : (() => {
          const directMatches = baseFiltered.filter(({ item }) =>
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.area.toLowerCase().includes(q) ||
            item.district.toLowerCase().includes(q) ||
            item.categoryLabel.toLowerCase().includes(q)
          );
          if (directMatches.length > 0) return directMatches;
          return baseFiltered.filter(({ item }) => synonymCats.includes(item.category));
        })();

    filtered.sort((a, b) => {
      if (sortBy === "price_asc") return a.item.price - b.item.price;
      if (sortBy === "price_desc") return b.item.price - a.item.price;
      if (sortBy === "newest") {
        return (
          new Date(b.item.createdAtIso).getTime() -
          new Date(a.item.createdAtIso).getTime()
        );
      }
      // Default: nearest first
      const da = a.dist ?? Number.MAX_SAFE_INTEGER;
      const db = b.dist ?? Number.MAX_SAFE_INTEGER;
      return da - db;
    });

    return filtered;
  }, [listings, query, selectedCategory, maxDistance, minPrice, maxPrice, condition, postedWithin, sortBy, userLocation]);

  const activeFilterCount = [
    selectedCategory !== "all",
    maxDistance > 0,
    minPrice !== "" || maxPrice !== "",
    condition !== "",
    postedWithin > 0,
  ].filter(Boolean).length;

  const scrollToResults = (e: React.FormEvent) => {
    e.preventDefault();
    document.getElementById("listings-results")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Hero Section (Preserves Official Nearvo Deep Navy + Gradient) */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 bg-brand-gradient opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-amberGold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {t.heroBadge}
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
            {t.heroTitleStart}{" "}
            <span className="text-transparent bg-clip-text bg-brand-gradient">
              {t.heroTitleHighlight}
            </span>
          </h1>
          <p className="mt-3 text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            {t.heroSubtitle}
          </p>

          {/* Big Search Box + Location + GPS */}
          <form
            onSubmit={scrollToResults}
            className="mt-6 max-w-4xl mx-auto bg-white rounded-2xl p-2 shadow-2xl space-y-2 sm:space-y-0 sm:flex sm:items-center sm:gap-2"
          >
            <div className="flex items-center gap-2 px-3 py-2 flex-1 border-b sm:border-b-0 sm:border-r border-slate-200">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full bg-transparent text-navy text-sm sm:text-base focus:outline-none placeholder:text-slate-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-slate-400 hover:text-navy"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 px-2.5 py-1.5 sm:w-52">
              <MapPin className="w-4 h-4 text-sunsetOrange shrink-0" />
              <select
                aria-label={t.selectDistrict}
                value={userLocation?.districtSlug || "all"}
                onChange={(e) => setDistrictLocation(e.target.value)}
                className="w-full bg-transparent text-navy font-semibold text-sm focus:outline-none"
              >
                <option value="all">{t.allKerala}</option>
                {KERALA_DISTRICTS.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {lang === "ml" ? d.nameMl : d.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-magenta hover:bg-electricPurple text-white font-bold px-6 py-3 rounded-xl transition shadow-md text-sm"
            >
              {t.searchBtn}
            </button>
          </form>

          {/* GPS & CTA row */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={detectLocation}
              disabled={locating}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition"
            >
              {locating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-amberGold" />
              ) : (
                <LocateFixed className="w-3.5 h-3.5 text-amberGold" />
              )}
              {locating ? t.locating : t.useMyLocation}
            </button>

            <Link
              href="/post-ad"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amberGold hover:bg-sunsetOrange text-navy hover:text-white text-xs font-extrabold transition shadow"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              {t.postFreeAd}
            </Link>
          </div>

          {userLocation && (
            <p className="mt-2.5 text-[11px] text-slate-300">
              {lang === "ml" ? "ലൊക്കേഷൻ:" : "Showing distances from"}{" "}
              <span className="font-bold text-amberGold">{userLocation.label}</span>
              {userLocation.isGps ? " (GPS)" : ""}
            </p>
          )}
          {locationError && (
            <p className="mt-2 text-xs text-amberGold font-medium">{locationError}</p>
          )}
        </div>
      </section>

      {/* Clear Sample Data Notice */}
      <div className="bg-amberGold/15 border-b border-amberGold/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-xs text-navy font-medium text-center">
          <SampleBadge show={true} />
          <span>{t.sampleNotice}</span>
        </div>
      </div>

      {/* Browse Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-navy">
              {t.exploreCategories}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {t.exploreSubtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(active ? "all" : cat.slug);
                  document
                    .getElementById("listings-results")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`rounded-2xl p-3.5 border transition group flex flex-col items-center text-center gap-2 ${
                  active
                    ? "bg-navy text-white border-navy shadow-md"
                    : "bg-white border-slate-200/80 hover:border-magenta/50 hover:shadow-md text-navy"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    active ? "bg-white/15" : "bg-slate-50"
                  }`}
                >
                  {iconMap[cat.icon]}
                </div>
                <div>
                  <p className="font-bold text-xs leading-tight">
                    {lang === "ml" ? cat.nameMl : cat.name}
                  </p>
                  <span
                    className={`text-[10px] font-medium ${
                      active ? "text-amberGold" : "text-slate-400"
                    }`}
                  >
                    {lang === "ml" ? cat.groupLabelMl : cat.groupLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Listings Results with Distance Sort & Filters */}
      <section
        id="listings-results"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-20"
      >
        {/* Header + Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-navy">
              {t.freshListings}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {fmt(t.resultsCount, { n: results.length })}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-magenta text-xs font-bold text-navy shadow-sm transition"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-magenta" />
              {t.filters}
              {activeFilterCount > 0 && (
                <span className="ml-0.5 bg-magenta text-white rounded-full px-1.5 py-0.5 text-[10px]">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <label className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-navy shadow-sm">
              <span className="text-slate-400 font-semibold hidden sm:inline">
                {t.sortBy}:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label={t.sortBy}
                className="bg-transparent focus:outline-none text-navy font-bold"
              >
                <option value="nearest">{t.sortNearest}</option>
                <option value="price_asc">{t.sortPriceLow}</option>
                <option value="price_desc">{t.sortPriceHigh}</option>
                <option value="newest">{t.sortNewest}</option>
              </select>
            </label>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-bold text-magenta hover:underline px-2 py-1"
              >
                {t.clearFilters}
              </button>
            )}
          </div>
        </div>

        {/* Collapsible Filter Panel */}
        {filtersOpen && (
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 mb-6 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                {t.category}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-slate-50 focus:outline-none focus:border-magenta"
              >
                <option value="all">{t.allCategories}</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {lang === "ml" ? c.nameMl : c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                {t.distance}
              </label>
              <select
                value={maxDistance}
                onChange={(e) => setMaxDistance(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-slate-50 focus:outline-none focus:border-magenta"
              >
                <option value={0}>{t.anyDistance}</option>
                {[5, 10, 25, 50].map((km) => (
                  <option key={km} value={km}>
                    {fmt(t.withinKm, { km })}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                {t.priceRange}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder={t.minPrice}
                  className="w-1/2 rounded-xl border border-slate-200 px-2.5 py-2 text-sm bg-slate-50 focus:outline-none focus:border-magenta"
                />
                <input
                  type="number"
                  min={0}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder={t.maxPrice}
                  className="w-1/2 rounded-xl border border-slate-200 px-2.5 py-2 text-sm bg-slate-50 focus:outline-none focus:border-magenta"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                {t.condition}
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as "" | ItemCondition)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-slate-50 focus:outline-none focus:border-magenta"
              >
                <option value="">{t.anyCondition}</option>
                <option value="new">{t.conditionNew}</option>
                <option value="used">{t.conditionUsed}</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                {t.postedDate}
              </label>
              <select
                value={postedWithin}
                onChange={(e) => setPostedWithin(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-slate-50 focus:outline-none focus:border-magenta"
              >
                <option value={0}>{t.anyTime}</option>
                <option value={1}>{t.last24h}</option>
                <option value={7}>{t.last7d}</option>
                <option value={30}>{t.last30d}</option>
              </select>
            </div>
          </div>
        )}

        {/* Grid */}
        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {results.map(({ item, dist }) => (
              <ListingCard key={item.id} listing={item} distance={dist} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <h3 className="font-bold text-lg text-navy">{t.noResultsTitle}</h3>
            <p className="text-sm text-slate-500 mt-1 mb-5">{t.noResultsSubtitle}</p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="bg-magenta hover:bg-electricPurple text-white font-bold px-5 py-2.5 rounded-full text-sm transition"
            >
              {t.clearFilters}
            </button>
          </div>
        )}
      </section>

      {/* Sponsored Shop Ads (Clearly marked Sample) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MOCK_SHOP_ADS.filter((a) => a.active).map((ad) => (
            <div
              key={ad.id}
              className="rounded-2xl p-6 bg-gradient-to-r from-navy to-electricPurple text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amberGold">
                    {t.sponsoredShop} · {ad.city}
                  </span>
                  <SampleBadge show={ad.isSample} />
                </div>
                <h3 className="text-lg font-extrabold mt-1">{ad.shopName}</h3>
                <p className="text-xs text-slate-200 mt-1 max-w-md">{ad.tagline}</p>
              </div>
              <Link
                href={ad.targetUrl}
                className="inline-flex items-center justify-center gap-1.5 bg-white text-navy hover:bg-amberGold px-4 py-2.5 rounded-full font-bold text-xs shrink-0 transition"
              >
                {ad.ctaLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
