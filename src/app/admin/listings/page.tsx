"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Check, X, Star, Trash2, Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { Listing, ListingStatus } from "@/lib/types";
import {
  deleteListingFromSupabase,
  fetchAllListingsFromSupabase,
  isListingExpired,
  updateListingInSupabase,
} from "@/lib/store";
import { MODERATION_CONFIG } from "@/lib/moderation";

export default function AdminListingsPage() {
  const [items, setItems] = useState<Listing[]>([]);
  const [filter, setFilter] = useState<"all" | ListingStatus>("all");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadListings = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: fetchError } = await fetchAllListingsFromSupabase();
    if (fetchError) {
      setError(fetchError);
      setItems([]);
    } else {
      setItems(data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadListings();
  }, [loadListings]);

  const updateStatus = async (id: string, status: ListingStatus) => {
    setBusyId(id);
    setError(null);
    const { data, error: updateError } = await updateListingInSupabase(id, { status });
    if (updateError || !data) {
      setError(updateError || "Failed to update listing status.");
    } else {
      setItems((prev) => prev.map((item) => (item.id === id ? data : item)));
    }
    setBusyId(null);
  };

  const toggleFeatured = async (id: string) => {
    const target = items.find((i) => i.id === id);
    if (!target) return;
    setBusyId(id);
    setError(null);
    const { data, error: updateError } = await updateListingInSupabase(id, {
      is_featured: !target.isFeatured,
    });
    if (updateError || !data) {
      setError(updateError || "Failed to toggle featured flag.");
    } else {
      setItems((prev) => prev.map((item) => (item.id === id ? data : item)));
    }
    setBusyId(null);
  };

  const removeItem = async (id: string) => {
    if (!window.confirm("Delete this listing permanently?")) return;
    setBusyId(id);
    setError(null);
    const { error: deleteError } = await deleteListingFromSupabase(id);
    if (deleteError) {
      setError(deleteError);
    } else {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
    setBusyId(null);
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
            Approve, reject, feature, or delete live Supabase ads. Auto-publish clean ads:{" "}
            <strong className="text-navy">
              {MODERATION_CONFIG.AUTO_PUBLISH_CLEAN_ADS ? "ON" : "OFF"}
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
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
          <button
            type="button"
            onClick={loadListings}
            disabled={loading}
            title="Refresh listings"
            aria-label="Refresh listings"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-magenta hover:text-magenta transition disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={loadListings}
            className="shrink-0 underline hover:text-red-900"
          >
            Retry
          </button>
        </div>
      )}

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
            {loading ? (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-slate-500">
                  <span className="inline-flex items-center gap-2 text-sm font-medium">
                    <Loader2 className="w-4 h-4 animate-spin text-magenta" />
                    Loading listings from Supabase...
                  </span>
                </td>
              </tr>
            ) : (
              <>
                {visible.map((item) => {
                  const expired = isListingExpired(item);
                  const isBusy = busyId === item.id;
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
                          {item.categoryLabel}
                          {item.area ? ` · ${item.area}` : ""}
                          {item.phone ? ` · ${item.phone}` : ""}
                        </p>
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
                          disabled={isBusy}
                          onClick={() => updateStatus(item.id, "approved")}
                          title="Approve"
                          aria-label="Approve"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-limeGreen/15 text-limeGreen hover:bg-limeGreen hover:text-white transition disabled:opacity-50"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => updateStatus(item.id, "rejected")}
                          title="Reject"
                          aria-label="Reject"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-amberGold/20 text-sunsetOrange hover:bg-sunsetOrange hover:text-white transition disabled:opacity-50"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => toggleFeatured(item.id)}
                          title="Toggle Featured"
                          aria-label="Toggle Featured"
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-lg transition disabled:opacity-50 ${
                            item.isFeatured
                              ? "bg-amberGold text-navy"
                              : "bg-slate-100 text-slate-400 hover:text-amberGold"
                          }`}
                        >
                          <Star className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => removeItem(item.id)}
                          title="Delete"
                          aria-label="Delete"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition disabled:opacity-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center text-slate-400">
                      {items.length === 0 ? "No listings yet" : "No listings match this filter."}
                    </td>
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
