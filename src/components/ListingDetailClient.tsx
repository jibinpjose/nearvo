"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowLeft,
  Share2,
  Link2,
  Check,
  Flag,
  X,
  Clock,
  Navigation,
  ChevronLeft,
  ChevronRight,
  User,
} from "lucide-react";
import { Listing, ReportReason } from "@/lib/types";
import { getCategory } from "@/lib/categories";
import { distanceKm, formatDistance } from "@/lib/locations";
import {
  daysUntilExpiry,
  fetchApprovedListingsFromSupabase,
  fetchListingBySlugFromSupabase,
  isListingExpired,
  nearvoStore,
  timeAgo,
} from "@/lib/store";
import { fmt } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { SafetyTips } from "./SafetyTips";
import { SampleBadge } from "./SampleBadge";
import { VerifiedBadge } from "./VerifiedBadge";
import { ListingCard } from "./ListingCard";

function buildAttributeRows(listing: Listing): { label: string; value: string }[] {
  const a = listing.attributes;
  const rows: { label: string; value: string }[] = [];
  if (listing.condition) {
    rows.push({ label: "Condition", value: listing.condition === "new" ? "New" : "Used" });
  }
  if (!a) return rows;
  if (a.year) rows.push({ label: "Year", value: a.year });
  if (a.kmDriven) rows.push({ label: "KM Driven", value: a.kmDriven });
  if (a.fuel) rows.push({ label: "Fuel", value: a.fuel });
  if (a.transmission) rows.push({ label: "Transmission", value: a.transmission });
  if (a.ownerCount) rows.push({ label: "Owners", value: a.ownerCount });
  if (a.brand) rows.push({ label: "Brand", value: a.brand });
  if (a.model) rows.push({ label: "Model", value: a.model });
  if (a.storageRam) rows.push({ label: "Storage / RAM", value: a.storageRam });
  if (a.billBox) rows.push({ label: "Bill / Box", value: a.billBox === "yes" ? "Available" : "Not available" });
  if (a.areaSize) rows.push({ label: "Size", value: `${a.areaSize} ${a.areaUnit || "cent"}` });
  if (a.propertyType) rows.push({ label: "Property Type", value: a.propertyType });
  if (a.roadAccess) rows.push({ label: "Road Access", value: a.roadAccess });
  if (a.subject) rows.push({ label: "Subject", value: a.subject });
  if (a.classLevel) rows.push({ label: "Class Level", value: a.classLevel });
  if (a.mode) rows.push({ label: "Mode", value: a.mode === "both" ? "Online & Offline" : a.mode });
  if (a.feePerMonth) rows.push({ label: "Fee / Month", value: a.feePerMonth });
  if (a.experienceYears) rows.push({ label: "Experience", value: a.experienceYears });
  if (a.chargeType) {
    const map: Record<string, string> = {
      per_visit: "Per Visit",
      per_day: "Per Day",
      per_shift: "Per Shift",
      per_month: "Per Month",
    };
    rows.push({ label: "Charge Type", value: map[a.chargeType] || a.chargeType });
  }
  if (a.serviceAreas) rows.push({ label: "Service Areas", value: a.serviceAreas });
  return rows;
}

export function ListingDetailClient({
  slug,
  initialListing,
}: {
  slug: string;
  initialListing: Listing | null;
}) {
  const { lang, t, userLocation } = useApp();
  const [listing, setListing] = useState<Listing | null>(initialListing);
  const [allActive, setAllActive] = useState<Listing[]>([]);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  // Report modal state
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState<ReportReason>("fake");
  const [reportNote, setReportNote] = useState("");
  const [reportDone, setReportDone] = useState(false);

  useEffect(() => {
    fetchListingBySlugFromSupabase(slug).then(({ data }) => {
      if (data) setListing(data);
    });
    fetchApprovedListingsFromSupabase().then(({ data }) => {
      setAllActive(data);
    });
  }, [slug]);

  const similar = useMemo(() => {
    if (!listing) return [];
    return allActive
      .filter((l) => l.id !== listing.id)
      .map((item) => ({
        item,
        sameCat: item.category === listing.category,
        dist: userLocation
          ? distanceKm(userLocation.lat, userLocation.lng, item.lat, item.lng)
          : distanceKm(listing.lat, listing.lng, item.lat, item.lng),
      }))
      .sort((a, b) => {
        if (a.sameCat !== b.sameCat) return a.sameCat ? -1 : 1;
        return a.dist - b.dist;
      })
      .slice(0, 3);
  }, [allActive, listing, userLocation]);

  if (!listing) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-navy">Listing not found</h1>
        <p className="text-sm text-slate-500 mt-2 mb-6">
          This ad may have been removed or expired.
        </p>
        <Link
          href="/"
          className="inline-block bg-magenta text-white font-bold px-6 py-2.5 rounded-full"
        >
          {t.backToHome}
        </Link>
      </div>
    );
  }

  const photos = listing.images?.length ? listing.images : ["/samples/service.svg"];
  const cat = getCategory(listing.category);
  const catLabel = cat ? (lang === "ml" ? cat.nameMl : cat.name) : listing.categoryLabel;
  const dist = userLocation
    ? distanceKm(userLocation.lat, userLocation.lng, listing.lat, listing.lng)
    : undefined;

  const digits = (listing.whatsapp || listing.phone).replace(/\D/g, "");
  const waDigits = digits.length === 10 ? `91${digits}` : digits;
  const waMessage = encodeURIComponent(`${t.whatsappPrefill} ${listing.title}`);
  const waHref = `https://wa.me/${waDigits}?text=${waMessage}`;

  const currentUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://nearvo.in/listing/${listing.slug}`;

  const shareWaHref = `https://wa.me/?text=${encodeURIComponent(
    `${listing.title} — ${listing.priceLabel}\n${currentUrl}`
  )}`;
  const shareFbHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    currentUrl
  )}`;

  const sellerActiveCount = allActive.filter((l) => l.sellerId === listing.sellerId).length;
  const memberSince = new Date(listing.createdAtIso).toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  });

  const attrRows = buildAttributeRows(listing);
  const expired = isListingExpired(listing);
  const daysLeft = daysUntilExpiry(listing.expiresAtIso);

  function handleCopyLink() {
    navigator.clipboard?.writeText(currentUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleReportSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!listing) return;
    nearvoStore.addReport({
      listingId: listing.id,
      listingSlug: listing.slug,
      listingTitle: listing.title,
      reason: reportReason,
      note: reportNote.trim() || undefined,
    });
    setReportDone(true);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 pb-28 lg:pb-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brightBlue hover:underline mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        {t.backToListings}
      </Link>

      {(listing.status === "sold" || expired) && (
        <div className="mb-5 rounded-2xl bg-slate-800 text-white px-4 py-3 text-sm font-bold text-center">
          {listing.status === "sold" ? t.soldBadge : t.expiredBadge} — This listing is no longer
          active in search results.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-5">
          {/* Photo Gallery */}
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="relative aspect-[16/10] bg-navy">
              <img
                src={photos[photoIdx]}
                alt={`${listing.title} - photo ${photoIdx + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                <span className="bg-white/95 text-navy text-xs font-bold px-3 py-1 rounded-full shadow">
                  {catLabel}
                </span>
                <SampleBadge show={listing.isSample} />
                {listing.isFeatured && (
                  <span className="bg-magenta text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    Featured
                  </span>
                )}
              </div>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => setPhotoIdx((i) => (i - 1 + photos.length) % photos.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-navy shadow hover:bg-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setPhotoIdx((i) => (i + 1) % photos.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 text-navy shadow hover:bg-white"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3 right-3 bg-navy/75 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                    {photoIdx + 1} / {photos.length}
                  </span>
                </>
              )}
            </div>

            {photos.length > 1 && (
              <div className="p-3 flex gap-2 overflow-x-auto bg-slate-50 border-t border-slate-100">
                {photos.map((p, idx) => (
                  <button
                    key={`${idx}-${p.slice(-10)}`}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                      idx === photoIdx ? "border-magenta" : "border-transparent opacity-70"
                    }`}
                  >
                    <img src={p} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Core Info */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-3xl font-extrabold text-magenta">{listing.priceLabel}</p>
                <h1 className="text-xl sm:text-2xl font-extrabold text-navy mt-1 leading-snug">
                  {listing.title}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1 font-medium">
                <MapPin className="w-4 h-4 text-sunsetOrange" />
                {listing.area}, {listing.district}, Kerala
              </span>
              {typeof dist === "number" && (
                <span className="inline-flex items-center gap-1 font-bold text-brightBlue">
                  <Navigation className="w-3.5 h-3.5" />
                  {formatDistance(dist)} {t.awaySuffix}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-slate-400">
                <Clock className="w-3.5 h-3.5" />
                {t.posted} {timeAgo(listing.createdAtIso, lang)}
              </span>
              {!expired && listing.status === "approved" && (
                <span className="text-[11px] font-medium text-slate-400">
                  • {daysLeft === 0 ? t.expiresToday : fmt(t.expiresInDays, { n: daysLeft })}
                </span>
              )}
            </div>

            <hr className="border-slate-100" />

            <div>
              <h2 className="font-bold text-navy mb-2 text-sm uppercase tracking-wider">
                {t.description}
              </h2>
              <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
                {listing.description}
              </p>
            </div>

            {/* Category Fields Table */}
            {attrRows.length > 0 && (
              <>
                <hr className="border-slate-100" />
                <div>
                  <h2 className="font-bold text-navy mb-3 text-sm uppercase tracking-wider">
                    {t.details}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {attrRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between bg-slate-50 rounded-xl px-3.5 py-2.5 text-sm border border-slate-100"
                      >
                        <span className="text-slate-500 text-xs font-medium">{row.label}</span>
                        <span className="text-navy font-bold text-xs text-right">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Share Buttons */}
            <hr className="border-slate-100" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500 inline-flex items-center gap-1 mr-1">
                  <Share2 className="w-3.5 h-3.5" />
                  {t.share}:
                </span>
                <a
                  href={shareWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-[#25D366]/15 text-[#128C7E] text-xs font-bold hover:bg-[#25D366] hover:text-white transition"
                >
                  WhatsApp
                </a>
                <a
                  href={shareFbHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-brightBlue/10 text-brightBlue text-xs font-bold hover:bg-brightBlue hover:text-white transition"
                >
                  Facebook
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 text-navy text-xs font-bold hover:bg-slate-200 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-limeGreen" /> : <Link2 className="w-3.5 h-3.5" />}
                  {copied ? t.linkCopied : t.copyLink}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setReportDone(false);
                  setReportNote("");
                  setReportOpen(true);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-red-600 transition"
              >
                <Flag className="w-3.5 h-3.5" />
                {t.reportAd}
              </button>
            </div>
          </div>

          {/* Safety Tips (shown on every detail page) */}
          <SafetyTips />
        </div>

        {/* Sidebar: Seller Card & Desktop CTAs */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4 lg:sticky lg:top-20">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.sellerCardTitle}
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-brand-gradient text-white font-extrabold flex items-center justify-center text-lg shrink-0">
                {listing.sellerName.charAt(0)}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-navy truncate">{listing.sellerName}</h3>
                  <VerifiedBadge verified={listing.verified} />
                </div>
                <p className="text-xs text-slate-500">
                  {listing.area}, {listing.district}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {t.memberSince} {memberSince} · {fmt(t.totalAds, { n: sellerActiveCount })}
                </p>
              </div>
            </div>

            <Link
              href={`/seller/${listing.sellerId}`}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl border border-slate-200 hover:border-magenta text-xs font-bold text-navy transition"
            >
              <User className="w-3.5 h-3.5" />
              {t.viewSellerProfile}
            </Link>

            <div className="hidden lg:flex flex-col gap-2.5 pt-2">
              <a
                href={`tel:${listing.phone}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-magenta hover:bg-electricPurple text-white font-bold py-3 rounded-xl transition shadow-md text-sm"
              >
                <Phone className="w-4 h-4" />
                {t.call} {listing.phone}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold py-3 rounded-xl transition shadow-md text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                {t.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Ads Near You */}
      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-extrabold text-navy mb-5">{t.similarNearYou}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {similar.map(({ item, dist: d }) => (
              <ListingCard key={item.id} listing={item} distance={d} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Bottom Bar: Call + WhatsApp */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
          <a
            href={`tel:${listing.phone}`}
            className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-electricPurple text-white font-bold py-3 rounded-xl text-sm shadow"
          >
            <Phone className="w-4 h-4" />
            {t.call}
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold py-3 rounded-xl text-sm shadow"
          >
            <MessageCircle className="w-4 h-4" />
            {t.whatsapp}
          </a>
        </div>
      </div>

      {/* Report Modal */}
      {reportOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.reportTitle}
          className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-navy text-lg">{t.reportTitle}</h3>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                aria-label="Close"
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {reportDone ? (
              <div className="py-6 text-center space-y-3">
                <Check className="w-12 h-12 text-limeGreen mx-auto" />
                <p className="text-sm font-semibold text-navy">{t.reportThanks}</p>
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="mt-2 bg-navy text-white text-sm font-bold px-5 py-2.5 rounded-full"
                >
                  OK
                </button>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-4">
                <div className="space-y-2">
                  {(
                    ["fake", "scam", "wrong_category", "sold_already", "offensive"] as ReportReason[]
                  ).map((r) => (
                    <label
                      key={r}
                      className={`flex items-center gap-3 p-3 rounded-xl border text-sm font-medium cursor-pointer transition ${
                        reportReason === r
                          ? "border-magenta bg-magenta/5 text-navy"
                          : "border-slate-200 text-slate-700"
                      }`}
                    >
                      <input
                        type="radio"
                        name="report-reason"
                        checked={reportReason === r}
                        onChange={() => setReportReason(r)}
                        className="accent-magenta"
                      />
                      <span>{t.reportReasons[r]}</span>
                    </label>
                  ))}
                </div>

                <textarea
                  rows={2}
                  value={reportNote}
                  onChange={(e) => setReportNote(e.target.value)}
                  placeholder={t.reportNotePlaceholder}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-magenta"
                />

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReportOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold"
                  >
                    {t.submitReport}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
