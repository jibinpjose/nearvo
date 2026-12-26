"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Clock, Navigation } from "lucide-react";
import { Listing } from "@/lib/types";
import { getCategory } from "@/lib/categories";
import { formatDistance } from "@/lib/locations";
import { timeAgo } from "@/lib/store";
import { useApp } from "./AppProvider";
import { SampleBadge } from "./SampleBadge";
import { VerifiedBadge } from "./VerifiedBadge";

export function ListingCard({
  listing,
  distance,
}: {
  listing: Listing;
  distance?: number;
}) {
  const { lang, t } = useApp();
  const cat = getCategory(listing.category);
  const catLabel = cat ? (lang === "ml" ? cat.nameMl : cat.name) : listing.categoryLabel;
  const cover = listing.images?.[0] || "/samples/service.svg";

  return (
    <Link
      href={`/listing/${listing.slug}`}
      className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-electricPurple/40 transition-all duration-300 flex flex-col"
    >
      {/* Photo container (lazy-loaded responsive image) */}
      <div className="relative aspect-[16/10] bg-navy overflow-hidden">
        <img
          src={cover}
          alt={listing.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/25 pointer-events-none" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-navy shadow-sm">
            {catLabel}
          </span>
          <div className="flex items-center gap-1.5">
            <SampleBadge show={listing.isSample} />
            {listing.isFeatured && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-magenta text-white shadow-sm">
                Featured
              </span>
            )}
          </div>
        </div>

        {/* Bottom price overlay */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
          <p className="text-xl sm:text-2xl font-extrabold text-white tracking-tight drop-shadow">
            {listing.priceLabel}
          </p>
          {typeof distance === "number" && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/95 text-navy shadow-sm shrink-0">
              <Navigation className="w-3 h-3 text-brightBlue" />
              {formatDistance(distance)}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-bold text-sm sm:text-base text-navy group-hover:text-magenta transition line-clamp-2 leading-snug">
            {listing.title}
          </h3>
          {listing.condition && (
            <span className="inline-block mt-1.5 text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600">
              {listing.condition === "new" ? t.conditionNew : t.conditionUsed}
            </span>
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1 font-medium truncate">
            <MapPin className="w-3.5 h-3.5 text-sunsetOrange shrink-0" />
            <span className="truncate">
              {listing.area}, {listing.district}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400 shrink-0">
            <Clock className="w-3.5 h-3.5" />
            {timeAgo(listing.createdAtIso, lang)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="text-slate-600 font-semibold truncate">
            {listing.sellerName}
          </span>
          <VerifiedBadge verified={listing.verified} />
        </div>
      </div>
    </Link>
  );
}
