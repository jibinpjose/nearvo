"use client";

import React, { useState } from "react";
import { ShopAd } from "@/lib/types";

export default function AdminShopAdsPage() {
  const [ads, setAds] = useState<ShopAd[]>([]);

  const toggleActive = (id: string) => {
    setAds((prev) =>
      prev.map((ad) => (ad.id === id ? { ...ad, active: !ad.active } : ad))
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy">Paid Shop Advertisements</h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage sponsored local shop banners driving Nearvo&apos;s monetization.
        </p>
      </div>

      {ads.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
          No paid shop ads yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ads.map((ad) => (
            <div
              key={ad.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-electricPurple uppercase">
                    {ad.city}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      ad.active
                        ? "bg-limeGreen/15 text-limeGreen"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {ad.active ? "Active" : "Paused"}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-navy">{ad.shopName}</h3>
                <p className="text-xs text-slate-500 mt-1">{ad.tagline}</p>
                <p className="text-[11px] text-slate-400 mt-3">
                  Expires: {ad.expiresAt}
                </p>
              </div>

              <button
                onClick={() => toggleActive(ad.id)}
                className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                  ad.active
                    ? "bg-slate-100 text-navy hover:bg-red-50 hover:text-red-600"
                    : "bg-magenta text-white hover:bg-electricPurple"
                }`}
              >
                {ad.active ? "Pause Campaign" : "Activate Campaign"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
