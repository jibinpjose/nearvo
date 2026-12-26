"use client";

import React from "react";
import { useApp } from "./AppProvider";

export function SampleBadge({ show }: { show?: boolean }) {
  const { t } = useApp();
  if (!show) return null;

  return (
    <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amberGold text-navy shadow-sm">
      {t.sampleBadge}
    </span>
  );
}
