"use client";

import React from "react";
import { BadgeCheck } from "lucide-react";
import { useApp } from "./AppProvider";

/**
 * Only renders a Verified badge when `verified === true` is explicitly set in data.
 * Never shows a fake badge on unverified or sample listings.
 */
export function VerifiedBadge({ verified }: { verified?: boolean }) {
  const { t } = useApp();
  if (verified !== true) return null;

  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-limeGreen bg-limeGreen/10 px-2 py-0.5 rounded-full">
      <BadgeCheck className="w-3.5 h-3.5" />
      {t.verifiedBadge}
    </span>
  );
}
