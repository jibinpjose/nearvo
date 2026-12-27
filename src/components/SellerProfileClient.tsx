"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Pencil,
  Trash2,
  CheckCircle2,
  RefreshCw,
  PlusCircle,
  LogOut,
  X,
} from "lucide-react";
import { Listing, SellerProfile } from "@/lib/types";
import {
  daysUntilExpiry,
  deleteListingFromSupabase,
  fetchListingsBySellerFromSupabase,
  formatInrPrice,
  isListingExpired,
  nearvoStore,
  updateListingInSupabase,
} from "@/lib/store";
import { fmt } from "@/lib/i18n";
import { useApp } from "./AppProvider";
import { VerifiedBadge } from "./VerifiedBadge";
import { SampleBadge } from "./SampleBadge";

export function SellerProfileClient({ sellerId }: { sellerId: string }) {
  const { t, currentUser, refreshUser } = useApp();
  const [seller, setSeller] = useState<SellerProfile | null>(null);
  const [ads, setAds] = useState<Listing[]>([]);
  const [editing, setEditing] = useState<Listing | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const isOwner = Boolean(currentUser && currentUser.id === sellerId);

  const loadData = async () => {
    const { data } = await fetchListingsBySellerFromSupabase(sellerId, isOwner);
    setAds(data);
    if (currentUser?.id === sellerId) {
      setSeller(currentUser);
    } else if (data.length > 0) {
      setSeller({
        id: sellerId,
        name: data[0].sellerName,
        phone: data[0].phone,
        district: data[0].district,
        area: data[0].area,
        memberSinceIso: data[0].createdAtIso,
        verified: false,
        isSample: false,
      });
    } else {
      setSeller(null);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sellerId, currentUser?.id]);

  function openEdit(ad: Listing) {
    setEditing(ad);
    setEditTitle(ad.title);
    setEditPrice(String(ad.price));
    setEditDesc(ad.description);
  }

  async function saveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    await updateListingInSupabase(editing.id, {
      title: editTitle.trim(),
      price: Number(editPrice),
      price_label: formatInrPrice(Number(editPrice)),
      description: editDesc.trim(),
    });
    setEditing(null);
    await loadData();
  }

  if (!seller) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h1 className="text-xl font-extrabold text-navy">Seller profile not found</h1>
        <Link href="/" className="mt-4 inline-block text-sm font-bold text-magenta hover:underline">
          {t.backToHome}
        </Link>
      </div>
    );
  }

  const memberSince = new Date(seller.memberSinceIso).toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Seller Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-brand-gradient text-white font-extrabold text-2xl flex items-center justify-center shrink-0">
            {seller.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-extrabold text-navy">{seller.name}</h1>
              <VerifiedBadge verified={seller.verified} />
              <SampleBadge show={seller.isSample} />
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 mt-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-sunsetOrange" />
                {seller.area}, {seller.district}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-brightBlue" />
                {t.memberSince} {memberSince}
              </span>
            </div>
          </div>
        </div>

        {isOwner && (
          <div className="flex flex-wrap gap-2">
            <Link
              href="/post-ad"
              className="inline-flex items-center gap-1.5 bg-magenta hover:bg-electricPurple text-white font-bold px-4 py-2 rounded-full text-xs transition"
            >
              <PlusCircle className="w-4 h-4" />
              {t.postFreeAd}
            </Link>
            <button
              type="button"
              onClick={() => {
                nearvoStore.signOutUser();
                refreshUser();
              }}
              className="inline-flex items-center gap-1.5 border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold px-4 py-2 rounded-full text-xs transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t.signOut}
            </button>
          </div>
        )}
      </div>

      {/* Listings */}
      <div>
        <h2 className="text-lg font-extrabold text-navy mb-4">
          {isOwner ? t.myProfile : `Ads by ${seller.name}`} ({ads.length})
        </h2>

        {ads.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-sm text-slate-500 mb-4">No ads posted yet.</p>
            {isOwner && (
              <Link
                href="/post-ad"
                className="inline-flex items-center gap-1.5 bg-magenta text-white font-bold px-5 py-2.5 rounded-full text-sm"
              >
                <PlusCircle className="w-4 h-4" />
                {t.postFreeAd}
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {ads.map((ad) => {
              const expired = isListingExpired(ad);
              const daysLeft = daysUntilExpiry(ad.expiresAtIso);
              return (
                <div
                  key={ad.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col sm:flex-row gap-4"
                >
                  <Link
                    href={`/listing/${ad.slug}`}
                    className="sm:w-44 aspect-[16/10] sm:aspect-auto sm:h-28 rounded-xl overflow-hidden bg-navy shrink-0"
                  >
                    <img
                      src={ad.images?.[0] || "/samples/service.svg"}
                      alt={ad.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-2 min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {ad.categoryLabel}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                            ad.status === "sold"
                              ? "bg-slate-800 text-white"
                              : expired
                              ? "bg-red-100 text-red-700"
                              : ad.status === "approved"
                              ? "bg-limeGreen/15 text-limeGreen"
                              : ad.status === "pending"
                              ? "bg-amberGold/20 text-sunsetOrange"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {expired ? t.expiredBadge : ad.status}
                        </span>
                        {!expired && ad.status === "approved" && (
                          <span className="text-[11px] text-slate-400">
                            {daysLeft === 0 ? t.expiresToday : fmt(t.expiresInDays, { n: daysLeft })}
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/listing/${ad.slug}`}
                        className="font-bold text-navy hover:text-magenta transition line-clamp-1"
                      >
                        {ad.title}
                      </Link>
                      <p className="text-base font-extrabold text-magenta mt-0.5">{ad.priceLabel}</p>
                    </div>

                    {isOwner && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => openEdit(ad)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-navy"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          {t.editAd}
                        </button>
                        {ad.status !== "sold" && (
                          <button
                            type="button"
                            onClick={async () => {
                              await updateListingInSupabase(ad.id, { status: "sold" });
                              await loadData();
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brightBlue/10 hover:bg-brightBlue hover:text-white text-xs font-bold text-brightBlue transition"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {t.markSold}
                          </button>
                        )}
                        {(expired || daysLeft <= 7 || ad.status === "sold") && (
                          <button
                            type="button"
                            onClick={async () => {
                              await updateListingInSupabase(ad.id, { status: "approved" });
                              await loadData();
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-limeGreen/15 hover:bg-limeGreen hover:text-white text-xs font-bold text-limeGreen transition"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            {t.renewAd}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={async () => {
                            if (window.confirm("Delete this ad permanently?")) {
                              await deleteListingFromSupabase(ad.id);
                              await loadData();
                            }
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-600 hover:text-white text-xs font-bold text-red-600 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {t.deleteAd}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <form
            onSubmit={saveEdit}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-navy text-lg">{t.editAd}</h3>
              <button type="button" onClick={() => setEditing(null)} className="p-1 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">{t.adTitleLabel}</label>
              <input
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-magenta"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">{t.adPriceLabel}</label>
              <input
                required
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-magenta"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">{t.adDescLabel}</label>
              <textarea
                required
                rows={4}
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-magenta"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-slate-600"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-magenta text-white text-sm font-bold"
              >
                {t.saveChanges}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
