"use client";

import React from "react";
import { ShieldAlert } from "lucide-react";
import { useApp } from "./AppProvider";

export function SafetyTips() {
  const { t } = useApp();

  return (
    <div className="bg-amberGold/10 border border-amberGold/40 rounded-2xl p-4 flex items-start gap-3">
      <ShieldAlert className="w-5 h-5 text-sunsetOrange shrink-0 mt-0.5" />
      <div className="text-xs leading-relaxed text-navy">
        <p className="font-bold text-navy mb-0.5">{t.safetyTitle}</p>
        <p className="text-slate-700">{t.safetyBody}</p>
      </div>
    </div>
  );
}
