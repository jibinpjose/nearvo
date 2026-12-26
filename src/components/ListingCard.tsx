import React from "react";
import Link from "next/link";
import { MapPin, Clock, BadgeCheck } from "lucide-react";
import { Listing } from "@/lib/data";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/listing/${listing.slug}`}
      className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-electricPurple/40 transition-all duration-300 flex flex-col"
    >
      {/* Top visual banner */}
      <div className="h-44 relative bg-gradient-to-br from-navy via-[#0b1b59] to-electricPurple/90 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-navy">
            {listing.categoryLabel}
          </span>
          {listing.isFeatured && (
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amberGold text-navy">
              Featured
            </span>
          )}
        </div>
        <div>
          <p className="text-2xl font-extrabold text-white tracking-tight">
            {listing.priceLabel}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-bold text-navy group-hover:text-magenta transition line-clamp-2 leading-snug">
            {listing.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
            {listing.description}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
          <span className="inline-flex items-center gap-1 font-medium">
            <MapPin className="w-3.5 h-3.5 text-sunsetOrange" />
            {listing.area}, {listing.city}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            {listing.createdAt}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-semibold">
          <BadgeCheck className="w-4 h-4 text-limeGreen" />
          <span className="text-slate-700">{listing.sellerName}</span>
          <span className="text-limeGreen">• {listing.sellerType}</span>
        </div>
      </div>
    </Link>
  );
}
