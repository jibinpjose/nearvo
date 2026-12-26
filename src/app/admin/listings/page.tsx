"use client";

import React, { useState } from "react";
import { Check, X, Star } from "lucide-react";
import { MOCK_LISTINGS, Listing } from "@/lib/data";

export default function AdminListingsPage() {
  const [items, setItems] = useState<Listing[]>(MOCK_LISTINGS);

  const updateStatus = (id: string, status: "approved" | "rejected") => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const toggleFeatured = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFeatured: !item.isFeatured } : item
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy">Moderate Listings</h1>
        <p className="text-sm text-slate-500 mt-1">
          Approve, reject, or feature user-submitted ads across Kerala.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="px-5 py-3.5">Listing</th>
              <th className="px-5 py-3.5">City</th>
              <th className="px-5 py-3.5">Price</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/70">
                <td className="px-5 py-4">
                  <p className="font-bold text-navy">{item.title}</p>
                  <p className="text-xs text-slate-500">
                    {item.categoryLabel} · {item.sellerName}
                  </p>
                </td>
                <td className="px-5 py-4 text-slate-600">{item.city}</td>
                <td className="px-5 py-4 font-bold text-navy">{item.priceLabel}</td>
                <td className="px-5 py-4">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase ${
                      item.status === "approved"
                        ? "bg-limeGreen/15 text-limeGreen"
                        : item.status === "pending"
                        ? "bg-amberGold/20 text-sunsetOrange"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-right space-x-2 whitespace-nowrap">
                  <button
                    onClick={() => updateStatus(item.id, "approved")}
                    title="Approve"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-limeGreen/15 text-limeGreen hover:bg-limeGreen hover:text-white transition"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => updateStatus(item.id, "rejected")}
                    title="Reject"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-red-100 text-red-600 hover:bg-red-600 hover:text-white transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => toggleFeatured(item.id)}
                    title="Toggle Featured"
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-lg transition ${
                      item.isFeatured
                        ? "bg-amberGold text-navy"
                        : "bg-slate-100 text-slate-400 hover:text-amberGold"
                    }`}
                  >
                    <Star className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
