"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ListChecks, Flag, Users, Megaphone } from "lucide-react";
import { MOCK_SHOP_ADS } from "@/lib/data";
import { isListingExpired, nearvoStore } from "@/lib/store";
import { Listing, ReportItem } from "@/lib/types";

export default function AdminDashboardPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [reports, setReports] = useState<ReportItem[]>([]);

  useEffect(() => {
    setListings(nearvoStore.getAllListings());
    setReports(nearvoStore.getReports());
  }, []);

  const liveCount = listings.filter((l) => l.status === "approved" && !isListingExpired(l)).length;
  const pendingCount = listings.filter((l) => l.status === "pending").length;
  const openReports = reports.filter((r) => r.status === "open").length;

  const stats = [
    { label: "Live Listings", value: liveCount.toString(), icon: ListChecks, color: "text-brightBlue" },
    { label: "Pending Review", value: pendingCount.toString(), icon: Users, color: "text-sunsetOrange" },
    { label: "Open Reports", value: openReports.toString(), icon: Flag, color: "text-red-500" },
    { label: "Sample Shop Ads", value: MOCK_SHOP_ADS.length.toString(), icon: Megaphone, color: "text-magenta" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy">Dashboard Overview</h1>
        <p className="text-sm text-slate-500 mt-1">
          Monitor Kerala listings, approve pending posts, and review reported ads.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-slate-500">{stat.label}</p>
                <p className="text-2xl font-extrabold text-navy mt-1">{stat.value}</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-slate-50 flex items-center justify-center">
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between gap-4">
          <div>
            <h3 className="font-bold text-navy text-lg">
              {pendingCount} listings waiting for moderation
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Ads containing flagged words or duplicate phone + title go to pending review automatically.
            </p>
          </div>
          <Link
            href="/admin/listings"
            className="inline-block text-center bg-magenta hover:bg-electricPurple text-white font-bold px-5 py-2.5 rounded-full text-sm transition w-fit"
          >
            Open Moderation Queue
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between gap-4">
          <div>
            <h3 className="font-bold text-navy text-lg">
              {openReports} open user reports
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Review ads reported as fake, scam, wrong category, sold, or offensive.
            </p>
          </div>
          <Link
            href="/admin/reports"
            className="inline-block text-center bg-navy hover:bg-electricPurple text-white font-bold px-5 py-2.5 rounded-full text-sm transition w-fit"
          >
            Review Reports
          </Link>
        </div>
      </div>
    </div>
  );
}
