"use client";

import React, { useState } from "react";
import Link from "next/link";
import { NearvoLogo } from "@/components/NearvoLogo";

export default function LoginPage() {
  const [role, setRole] = useState<"seeker" | "provider">("seeker");

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm text-center">
        <div className="flex justify-center mb-4">
          <NearvoLogo variant="light" size={44} showTagline={true} />
        </div>
        <h1 className="text-xl font-extrabold text-navy mt-4">Welcome Back</h1>
        <p className="text-xs text-slate-500 mt-1 mb-6">
          Sign in to manage your listings, messages, or service profile.
        </p>

        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => setRole("seeker")}
            className={`py-2 text-xs font-bold rounded-lg transition ${
              role === "seeker" ? "bg-navy text-white shadow" : "text-slate-600"
            }`}
          >
            Seeker / Buyer
          </button>
          <button
            type="button"
            onClick={() => setRole("provider")}
            className={`py-2 text-xs font-bold rounded-lg transition ${
              role === "provider" ? "bg-magenta text-white shadow" : "text-slate-600"
            }`}
          >
            Service Provider
          </button>
        </div>

        <form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-xs font-bold text-navy mb-1">Email or Phone</label>
            <input
              type="text"
              required
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-navy mb-1">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
            />
          </div>
          <Link
            href="/"
            className="block text-center w-full bg-magenta hover:bg-electricPurple text-white font-bold py-3 rounded-xl transition shadow-md"
          >
            Sign In as {role === "seeker" ? "Seeker" : "Provider"}
          </Link>
        </form>
      </div>
    </div>
  );
}
