"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Flag, Check, Ban, Trash2 } from "lucide-react";
import { ReportItem } from "@/lib/types";
import {
  deleteListingFromSupabase,
  nearvoStore,
  timeAgo,
  updateListingInSupabase,
} from "@/lib/store";

const REASON_LABELS: Record<string, string> = {
  fake: "Fake / misleading",
  scam: "Suspected scam",
  wrong_category: "Wrong category",
  sold_already: "Sold already",
  offensive: "Offensive",
};

export default function AdminReportsPage() {
  const [reports, setReports] = useState<ReportItem[]>([]);

  useEffect(() => {
    setReports(nearvoStore.getReports());
  }, []);

  const dismiss = (id: string) => {
    setReports(nearvoStore.updateReportStatus(id, "dismissed"));
  };

  const rejectAd = async (report: ReportItem) => {
    await updateListingInSupabase(report.listingId, { status: "rejected" });
    setReports(nearvoStore.updateReportStatus(report.id, "resolved"));
  };

  const deleteAd = async (report: ReportItem) => {
    if (!window.confirm("Delete this reported listing permanently?")) return;
    await deleteListingFromSupabase(report.listingId);
    setReports(nearvoStore.updateReportStatus(report.id, "resolved"));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-navy">Reported Ads</h1>
        <p className="text-sm text-slate-500 mt-1">
          Review ads flagged by Nearvo users and take moderation action.
        </p>
      </div>

      {reports.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-2">
          <Flag className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="font-bold text-navy">No reports yet</h3>
          <p className="text-sm text-slate-500">
            When users click &ldquo;Report this ad&rdquo; on any listing, it will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map((report) => (
            <div
              key={report.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-red-100 text-red-700">
                    {REASON_LABELS[report.reason] || report.reason}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      report.status === "open"
                        ? "bg-amberGold/20 text-sunsetOrange"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {report.status}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {timeAgo(report.createdAtIso)}
                  </span>
                </div>
                <Link
                  href={`/listing/${report.listingSlug}`}
                  className="font-bold text-navy hover:text-magenta block truncate"
                >
                  {report.listingTitle}
                </Link>
                {report.note && (
                  <p className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-1.5 inline-block">
                    &ldquo;{report.note}&rdquo;
                  </p>
                )}
              </div>

              {report.status === "open" && (
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => dismiss(report.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-navy"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Dismiss
                  </button>
                  <button
                    type="button"
                    onClick={() => rejectAd(report)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amberGold/20 hover:bg-sunsetOrange hover:text-white text-xs font-bold text-sunsetOrange transition"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    Reject Ad
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteAd(report)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-600 hover:text-white text-xs font-bold text-red-600 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete Ad
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
