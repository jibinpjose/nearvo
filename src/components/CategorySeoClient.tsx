"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, ArrowLeft, PlusCircle } from "lucide-react";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { KERALA_DISTRICTS, distanceKm, findDistrict } from "@/lib/locations";
import { nearvoStore } from "@/lib/store";
import { MOCK_LISTINGS } from "@/lib/data";
import { Listing } from "@/lib/types";
import { useApp } from "./AppProvider";
import { ListingCard } from "./ListingCard";
import { SampleBadge } from "./SampleBadge";

export function CategorySeoClient({
  districtSlug,
  categorySlug,
}: {
  districtSlug: string;
  categorySlug: string;
}) {
  const { lang, t } = useApp();
  const [listings, setListings] = useState<Listing[]>(() =>
    MOCK_LISTINGS.filter((l) => l.status === "approved")
  );

  useEffect(() => {
    setListings(nearvoStore.getActiveListings());
  }, []);

  const district = findDistrict(districtSlug);
  const category = getCategory(categorySlug);
  const districtName = district
    ? lang === "ml"
      ? district.nameMl
      : district.name
    : districtSlug;
  const catName = category
    ? lang === "ml"
      ? category.nameMl
      : category.name
    : categorySlug;

  const { exact, nearby } = useMemo(() => {
    const refLat = district?.lat ?? 10.8505;
    const refLng = district?.lng ?? 76.2711;

    const matchingCat = listings
      .filter((l) => l.category === categorySlug)
      .map((item) => ({
        item,
        dist: distanceKm(refLat, refLng, item.lat, item.lng),
      }))
      .sort((a, b) => a.dist - b.dist);

    const exactMatches = matchingCat.filter(
      ({ item }) =>
        district && item.district.toLowerCase() === district.name.toLowerCase()
    );
    const nearbyMatches = matchingCat.filter(
      ({ item }) =>
        !district || item.district.toLowerCase() !== district.name.toLowerCase()
    );

    return { exact: exactMatches, nearby: nearbyMatches };
  }, [listings, categorySlug, district]);

  const featuredDistricts = [
    "malappuram",
    "kozhikode",
    "ernakulam",
    "thrissur",
    "thiruvananthapuram",
    "kannur",
    "kottayam",
    "palakkad",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-4 flex flex-wrap items-center gap-1.5">
        <Link href="/" className="text-brightBlue hover:underline font-semibold inline-flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" />
          {t.backToHome}
        </Link>
        <span>/</span>
        <span>Kerala</span>
        <span>/</span>
        <span>{districtName}</span>
        <span>/</span>
        <span className="text-navy font-semibold">{catName}</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">
              {catName} {lang === "ml" ? "—" : "in"}{" "}
              <span className="text-magenta">{districtName}</span>
            </h1>
            <SampleBadge show={true} />
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 flex items-center gap-1">
            <MapPin className="w-4 h-4 text-sunsetOrange" />
            {lang === "ml"
              ? `${districtName}-ൽ നിന്നുള്ള ദൂരം അനുസരിച്ച് ക്രമീകരിച്ചത്`
              : `Sorted nearest first from ${district?.name || districtSlug}, Kerala`}
          </p>
        </div>

        <Link
          href="/post-ad"
          className="inline-flex items-center justify-center gap-1.5 bg-magenta hover:bg-electricPurple text-white font-bold px-5 py-2.5 rounded-full text-xs sm:text-sm shadow transition shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          {t.postFreeAd}
        </Link>
      </div>

      {/* District Switcher */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {featuredDistricts.map((slug) => {
          const d = KERALA_DISTRICTS.find((x) => x.slug === slug);
          if (!d) return null;
          const active = district?.slug === d.slug;
          return (
            <Link
              key={slug}
              href={`/kerala/${d.slug}/${categorySlug}`}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                active
                  ? "bg-navy text-white"
                  : "bg-white border border-slate-200 text-navy hover:border-magenta"
              }`}
            >
              {lang === "ml" ? d.nameMl : d.name}
            </Link>
          );
        })}
      </div>

      {/* Category Switcher */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
        {CATEGORIES.map((c) => {
          const active = c.slug === categorySlug;
          return (
            <Link
              key={c.slug}
              href={`/kerala/${district?.slug || districtSlug}/${c.slug}`}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition ${
                active
                  ? "bg-magenta text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {lang === "ml" ? c.nameMl : c.name}
            </Link>
          );
        })}
      </div>

      {exact.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {exact.map(({ item, dist }) => (
            <ListingCard key={item.id} listing={item} distance={dist} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center mb-10">
          <h2 className="font-bold text-lg text-navy">
            {lang === "ml"
              ? `${districtName}-ൽ ഇതുവരെ ${catName} പരസ്യങ്ങൾ ഇല്ല`
              : `No ${category?.name || categorySlug} ads in ${district?.name || districtSlug} yet`}
          </h2>
          <p className="text-sm text-slate-500 mt-1 mb-5">
            {lang === "ml"
              ? "ആദ്യത്തെ സൗജന്യ പരസ്യം ഇപ്പോൾ പോസ്റ്റ് ചെയ്യൂ!"
              : "Be the first to post a free ad here!"}
          </p>
          <Link
            href="/post-ad"
            className="inline-block bg-magenta text-white font-bold px-6 py-2.5 rounded-full text-sm"
          >
            {t.postFreeAd}
          </Link>
        </div>
      )}

      {nearby.length > 0 && (
        <section>
          <h2 className="text-lg font-extrabold text-navy mb-4">
            {lang === "ml"
              ? "സമീപ ജില്ലകളിൽ നിന്ന്"
              : `Nearby ${category?.name || categorySlug} across Kerala`}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {nearby.map(({ item, dist }) => (
              <ListingCard key={item.id} listing={item} distance={dist} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
