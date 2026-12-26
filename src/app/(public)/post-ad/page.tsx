"use client";

import React, { useState } from "react";
import { CheckCircle2, PlusCircle } from "lucide-react";
import { CATEGORIES, KERALA_CITIES } from "@/lib/data";

export default function PostAdPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <CheckCircle2 className="w-16 h-16 text-limeGreen mx-auto mb-4" />
        <h1 className="text-3xl font-extrabold text-navy">Listing Submitted!</h1>
        <p className="text-slate-600 mt-2 text-sm">
          Your ad has been sent to the Nearvo Admin Portal for quick review and will appear live
          shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 bg-magenta text-white font-bold px-6 py-2.5 rounded-full"
        >
          Post Another Ad
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
        <h1 className="text-2xl font-extrabold text-navy">Post a Free Ad on Nearvo</h1>
        <p className="text-sm text-slate-500 mt-1 mb-6">
          List used items or promote your local service across Kerala for free.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-navy mb-1">Ad Title</label>
            <input
              required
              type="text"
              placeholder="e.g., iPhone 13 128GB or Experienced Home Nurse"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Category</label>
              <select className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-magenta">
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">City</label>
              <select className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-magenta">
                {KERALA_CITIES.slice(1).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Locality / Area</label>
              <input
                required
                type="text"
                placeholder="e.g., Nadakkavu, Kakkanad"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">Price / Rate (₹)</label>
              <input
                required
                type="number"
                placeholder="e.g., 15000"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy mb-1">Phone Number</label>
            <input
              required
              type="tel"
              placeholder="+91 9XXXXXXXXX"
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-navy mb-1">Description</label>
            <textarea
              required
              rows={4}
              placeholder="Include condition, experience, availability, or key features..."
              className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-magenta hover:bg-electricPurple text-white font-bold py-3 rounded-xl shadow-md transition"
          >
            <PlusCircle className="w-4 h-4" />
            Submit Listing for Approval
          </button>
        </form>
      </div>
    </div>
  );
}
