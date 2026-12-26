import React from "react";
import Link from "next/link";
import { ListChecks, Megaphone, Users, IndianRupee } from "lucide-react";
import { MOCK_LISTINGS, MOCK_SHOP_ADS } from "@/lib/data";

export default function AdminDashboardPage() {
  const pendingCount = MOCK_LISTINGS.filter((l) => l.status === "pending").length;
  const approvedCount = MOCK_LISTINGS.filter((l) => l.status === "approved").length;

  const stats = [
    { label: "Live Listings", value: approvedCount.toString(), icon: ListChecks, color: "text-brightBlue" },
    { label: "Pending Review", value: pendingCount.toString(), icon: Users, color: "text-sunsetOrange" },
    { label: "Active Shop Ads", value: MOCK_SHOP_ADS.length.toString(), icon: Megaphone, color: "text-magenta" },
    { label: "Monthly Ad Revenue", value: "₹24,500", icon: IndianRupee, color: "text-limeGreen" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-navy">Dashboard Overview</h1>
        <p className="text-sm text-slate-500 mt-1">
          Monitor Kerala listings, approve pending posts, and manage paid shop banners.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-navy text-lg">
            {pendingCount} listings waiting for moderation
          </h3>
          <p className="text-sm text-slate-500">
            Review and approve submitted classifieds and service provider profiles.
          </p>
        </div>
        <Link
          href="/admin/listings"
          className="bg-magenta hover:bg-electricPurple text-white font-bold px-5 py-2.5 rounded-full text-sm transition shrink-0"
        >
          Open Moderation Queue
        </Link>
      </div>
    </div>
  );
}
