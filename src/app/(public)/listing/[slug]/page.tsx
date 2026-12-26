import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone, BadgeCheck, ArrowLeft, ShieldCheck } from "lucide-react";
import { MOCK_LISTINGS } from "@/lib/data";

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = MOCK_LISTINGS.find((l) => l.slug === slug);

  if (!listing) return notFound();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brightBlue hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="h-72 rounded-3xl bg-gradient-to-br from-navy via-[#0c1d63] to-electricPurple p-8 flex flex-col justify-between text-white shadow-lg">
            <div className="flex items-center gap-2">
              <span className="bg-white/95 text-navy text-xs font-bold px-3 py-1 rounded-full">
                {listing.categoryLabel}
              </span>
              {listing.isFeatured && (
                <span className="bg-amberGold text-navy text-xs font-bold px-3 py-1 rounded-full">
                  Featured
                </span>
              )}
            </div>
            <div>
              <p className="text-4xl font-extrabold">{listing.priceLabel}</p>
              <p className="text-slate-200 text-sm mt-1 flex items-center gap-1">
                <MapPin className="w-4 h-4 text-amberGold" />
                {listing.area}, {listing.city}, Kerala
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h1 className="text-2xl font-extrabold text-navy">{listing.title}</h1>
            <p className="text-xs text-slate-400 mt-1">Posted {listing.createdAt}</p>
            <hr className="my-5 border-slate-100" />
            <h2 className="font-bold text-navy mb-2">Description</h2>
            <p className="text-slate-600 text-sm leading-relaxed">{listing.description}</p>
          </div>
        </div>

        {/* Contact Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-brand-gradient text-white font-extrabold flex items-center justify-center text-lg">
                {listing.sellerName.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-navy">{listing.sellerName}</h3>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-limeGreen">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  {listing.sellerType}
                </span>
              </div>
            </div>

            <a
              href={`tel:${listing.phone}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-magenta hover:bg-electricPurple text-white font-bold py-3 rounded-xl transition shadow-md"
            >
              <Phone className="w-4 h-4" />
              Call {listing.phone}
            </a>

            <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-500 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-brightBlue shrink-0 mt-0.5" />
              <span>
                Always inspect items or verify credentials in person before making any advance
                payment.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
