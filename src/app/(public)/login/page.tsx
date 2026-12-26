"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Phone, KeyRound, AlertCircle, Loader2 } from "lucide-react";
import { NearvoLogo } from "@/components/NearvoLogo";
import { useApp } from "@/components/AppProvider";
import { KERALA_DISTRICTS } from "@/lib/locations";
import { nearvoStore } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const { t, lang, refreshUser, currentUser } = useApp();

  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("Kozhikode");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mockMode, setMockMode] = useState(true);

  if (currentUser) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
          <div className="w-16 h-16 rounded-full bg-brand-gradient text-white font-extrabold text-2xl flex items-center justify-center mx-auto">
            {currentUser.name.charAt(0)}
          </div>
          <h1 className="text-xl font-extrabold text-navy">{currentUser.name}</h1>
          <p className="text-xs text-slate-500">{currentUser.phone} · {currentUser.district}</p>
          <div className="flex flex-col gap-2 pt-2">
            <button
              type="button"
              onClick={() => router.push("/profile")}
              className="w-full bg-magenta hover:bg-electricPurple text-white font-bold py-3 rounded-xl text-sm transition"
            >
              {t.myProfile}
            </button>
            <button
              type="button"
              onClick={() => {
                nearvoStore.signOutUser();
                refreshUser();
              }}
              className="w-full border border-slate-200 text-slate-600 font-bold py-2.5 rounded-xl text-sm hover:bg-slate-50 transition"
            >
              {t.signOut}
            </button>
          </div>
        </div>
      </div>
    );
  }

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const digits = phone.replace(/\D/g, "").slice(-10);
    if (digits.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send", phone: digits }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not send OTP.");
        return;
      }
      setMockMode(data.provider === "mock");
      setStep("otp");
    } catch {
      setError("Network error while sending OTP.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const digits = phone.replace(/\D/g, "").slice(-10);

    setLoading(true);
    try {
      const res = await fetch("/api/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify", phone: digits, otp: otp.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "OTP verification failed.");
        return;
      }

      nearvoStore.setCurrentUser({
        id: data.sellerId,
        name: name.trim(),
        phone: data.phone,
        district,
        area: district,
        memberSinceIso: new Date().toISOString(),
        verified: false,
        isSample: false,
      });
      refreshUser();
      router.push("/profile");
    } catch {
      setError("Network error while verifying OTP.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-16">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex justify-center mb-3">
          <NearvoLogo variant="light" size={40} showTagline={false} />
        </div>
        <h1 className="text-xl font-extrabold text-navy text-center mt-2">
          {t.loginTitle}
        </h1>
        <p className="text-xs text-slate-500 text-center mt-1 mb-5">
          {t.loginSubtitle}
        </p>

        {mockMode && (
          <div className="mb-4 rounded-xl bg-amberGold/15 border border-amberGold/40 px-3.5 py-2.5 text-[11px] font-medium text-navy">
            {t.mockOtpNotice}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2 rounded-xl bg-magenta/10 border border-magenta/30 px-3.5 py-2.5 text-xs font-semibold text-[#a50050]"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-magenta" />
            <span>{error}</span>
          </div>
        )}

        {step === "phone" ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-navy mb-1">
                {t.yourNameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Rahul Nair"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy mb-1">
                {t.districtLabel}
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-magenta"
              >
                {KERALA_DISTRICTS.map((d) => (
                  <option key={d.slug} value={d.name}>
                    {lang === "ml" ? d.nameMl : d.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy mb-1">
                {t.whatsappLabel}
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98470 XXXXX"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-magenta"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-magenta hover:bg-electricPurple text-white font-bold py-3 rounded-xl shadow-md transition text-sm disabled:opacity-60"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {t.sendOtp}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <p className="text-xs text-slate-600 text-center">
              OTP sent to <span className="font-bold text-navy">+91 {phone.replace(/\D/g, "").slice(-10)}</span>
            </p>
            <div>
              <label className="block text-xs font-bold text-navy mb-1">
                {t.otpLabel}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-2.5 text-sm tracking-widest font-bold focus:outline-none focus:border-magenta"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-magenta hover:bg-electricPurple text-white font-bold py-3 rounded-xl shadow-md transition text-sm disabled:opacity-60"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {t.verifyOtp}
            </button>

            <button
              type="button"
              onClick={() => {
                setStep("phone");
                setOtp("");
                setError(null);
              }}
              className="w-full text-xs font-semibold text-slate-500 hover:text-navy"
            >
              Change number
            </button>
          </form>
        )}

        <p className="mt-5 text-[10px] text-center text-slate-400">
          Ready for MSG91 or Firebase Phone Auth via <code className="font-semibold">OTP_PROVIDER</code>.
        </p>
      </div>
    </div>
  );
}
