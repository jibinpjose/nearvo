"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/components/AppProvider";
import { SellerProfileClient } from "@/components/SellerProfileClient";

export default function MyProfilePage() {
  const { currentUser, t } = useApp();

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
          <h1 className="text-xl font-extrabold text-navy">{t.loginTitle}</h1>
          <p className="text-sm text-slate-500">{t.loginSubtitle}</p>
          <Link
            href="/login"
            className="inline-block bg-magenta hover:bg-electricPurple text-white font-bold px-6 py-3 rounded-full text-sm transition"
          >
            {t.signIn}
          </Link>
        </div>
      </div>
    );
  }

  return <SellerProfileClient sellerId={currentUser.id} />;
}
