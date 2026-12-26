import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowLeft } from "lucide-react";
import { CATEGORIES, KERALA_CITIES, MOCK_LISTINGS } from "@/lib/data";
import { ListingCard } from "@/components/ListingCard";

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string; category: string }>;
}): Promise<Metadata> {
  const { city, category } = await params;
  const cityName = capitalize(city);
  const cat = CATEGORIES.find((c) => c.slug === category);
  const catName = cat ? cat.name : category;

  return {
    title: `${catName} in ${cityName}, Kerala`,
    description: `Find verified ${catName.toLowerCase()} listings and local providers in ${cityName}, Kerala on Nearvo (nearvo.in). Free to browse and post.`,
  };
}

export default async function CityCategoryPage({
  params,
}: {
  params: Promise<{ city: string; category: string }>;
}) {
  const { city, category } = await params;
  const cityName = capitalize(city);
  const cat = CATEGORIES.find((c) => c.slug === category);
  const catName = cat ? cat.name : category;

  const filtered = MOCK_LISTINGS.filter(
    (l) =>
      l.status === "approved" &&
      (l.category === category || city.toLowerCase() === "all")
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brightBlue hover:underline mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-navy">
            {catName} in <span className="text-magenta">{cityName}</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
            <MapPin className="w-4 h-4 text-sunsetOrange" />
            Showing local listings across Kerala
          </p>
        </div>

        {/* City Pills */}
        <div className="flex flex-wrap gap-2">
          {KERALA_CITIES.slice(1, 6).map((c) => (
            <Link
              key={c}
              href={`/${c.toLowerCase()}/${category}`}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                c.toLowerCase() === city.toLowerCase()
                  ? "bg-navy text-white"
                  : "bg-white border border-slate-200 text-navy hover:border-magenta"
              }`}
            >
              {c}
            </Link>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <h3 className="font-bold text-lg text-navy">No listings yet in this category</h3>
          <p className="text-sm text-slate-500 mt-1 mb-5">
            Be the first to post a free {catName.toLowerCase()} listing in {cityName}!
          </p>
          <Link
            href="/post-ad"
            className="inline-block bg-magenta text-white font-bold px-6 py-2.5 rounded-full"
          >
            Post Free Ad
          </Link>
        </div>
      )}
    </div>
  );
}
