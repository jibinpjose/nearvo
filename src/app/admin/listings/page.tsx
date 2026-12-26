"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, X, Star, Trash2 } from "lucide-react";
import { Listing, ListingStatus } from "@/lib/types";
import { isListingExpired, nearvoStore } from "@/lib/store";
import { MODERATION_CONFIG } from "@/lib/moderation";

export default function AdminListingsPage() {
  const [items, setItems] = useState<Listing[]>([]);
  const [filter, setFilter] = useState<"all" | ListingStatus>("all");

  useEffect(() => {
    setItems(nearvoStore.getAllListings());
  }, []);

  const updateStatus = (id: string, status: ListingStatus) => {
    setItems(nearvoStore.setListingStatus(id, status));
  };

  const toggleFeatured = (id: string) => {
    const target = items.find((i) => i.id === id);
    if (!target) return;
    setItems(nearvoStore.updateListing(id, { isFeatured: !target.isFeatured }));
  };

  const removeItem = (id: string) => {
    if (!window.confirm("Delete this listing permanently?")) return;
    setItems(nearvoStore.deleteListing(id));
  };

  const visible = items.filter((item) => {
    if (filter === "all") return true;
    if (filter === "expired") return isListingExpired(item);
    return item.status === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-navy">Moderate Listings</h1>
          <p className="text-sm text-slate-500 mt-1">
            Approve, reject, feature, or delete ads. Auto-publish clean ads:{" "}
            <strong className="text-navy">
              {MODERATION_CONFIG.AUTO_PUBLISH_CLEAN_ADS ? "ON" : "OFF"}
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["all", "pending", "approved", "rejected", "sold", "expired"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize transition ${
                filter === s
                  ? "bg-navy text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-magenta"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[680px]">
          <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-5 py-3.5">Listing</th>
              <th className="px-5 py-3.5">District</th>
              <th className="px-5 py-3.5">Price</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((item) => {
              const expired = isListingExpired(item);
              return (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <Link
                      href={`/listing/${item.slug}`}
                      className="font-bold text-navy hover:text-magenta transition"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {item.categoryLabel} · {item.sellerName} · {item.phone}
                      {item.isSample ? " · Sample" : ""}
                    </p>
                    {item.moderationNote && (
                      <p className="text-[11px] font-semibold text-sunsetOrange mt-1">
                        Flag: {item.moderationNote}
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{item.district}</td>
                  <td className="px-5 py-4 font-bold text-navy">{item.priceLabel}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase ${
                        expired
                          ? "bg-red-100 text-red-700"
                          : item.status === "approved"
                          ? "bg-limeGreen/15 text-limeGreen"
                          : item.status === "pending"
                          ? "bg-amberGold/20 text-sunsetOrange"
                          : item.status === "sold"
                          ? "bg-slate-800 text-white"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {expired ? "expired" : item.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right space-x-1.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => updateStatus(item.id, "approved")}
                      title="Approve"
                      aria-label="Approve"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-limeGreen/15 text-limeGreen hover:bg-limeGreen hover:text-white transition"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStatus(item.id, "rejected")}
                      title="Reject"
                      aria-label="Reject"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amberGold/20 text-sunsetOrange hover:bg-sunsetOrange hover:text-white transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFeatured(item.id)}
                      title="Toggle Featured"
                      aria-label="Toggle Featured"
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg transition ${
                        item.isFeatured
                          ? "bg-amberGold text-navy"
                          : "bg-slate-100 text-slate-400 hover:text-amberGold"
                      }`}
                    >
                      <Star className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      title="Delete"
                      aria-label="Delete"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-slate-400">
                  No listings match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
