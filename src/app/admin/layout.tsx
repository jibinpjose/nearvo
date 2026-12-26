"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ListChecks,
  Megaphone,
  ArrowLeft,
  LogOut,
  Lock,
  Mail,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";
import { NearvoLogo } from "@/components/NearvoLogo";
import { supabase } from "@/lib/supabase";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/listings", label: "Moderate Listings", icon: ListChecks },
  { href: "/admin/shop-ads", label: "Paid Shop Ads", icon: Megaphone },
];

const UNAUTHORIZED_MESSAGE = "This account does not have admin access.";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const verifyAdminRole = useCallback(async (userId: string, userEmail?: string) => {
    if (!supabase) return false;

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();

    if (profileError || profile?.role !== "admin") {
      setError(UNAUTHORIZED_MESSAGE);
      setIsAuthorized(false);
      setAdminEmail(null);
      await supabase.auth.signOut();
      return false;
    }

    setError(null);
    setAdminEmail(userEmail ?? null);
    setIsAuthorized(true);
    return true;
  }, []);

  useEffect(() => {
    let active = true;

    async function checkSession() {
      if (!supabase) {
        if (active) {
          setCheckingAuth(false);
        }
        return;
      }

      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!active) return;

        if (session?.user) {
          await verifyAdminRole(session.user.id, session.user.email);
        } else {
          setIsAuthorized(false);
          setAdminEmail(null);
        }
      } catch {
        if (active) {
          setIsAuthorized(false);
          setAdminEmail(null);
        }
      } finally {
        if (active) {
          setCheckingAuth(false);
        }
      }
    }

    checkSession();

    if (!supabase) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || !session) {
        setIsAuthorized(false);
        setAdminEmail(null);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [verifyAdminRole]);

  async function handleSignIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!supabase) {
      setError("Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment.");
      return;
    }

    setSubmitting(true);
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError || !data.session?.user) {
        setError(signInError?.message || "Invalid email or password.");
        return;
      }

      const ok = await verifyAdminRole(data.session.user.id, data.session.user.email);
      if (ok) {
        setPassword("");
      }
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSignOut() {
    if (!supabase) return;
    setSigningOut(true);
    try {
      await supabase.auth.signOut();
      setIsAuthorized(false);
      setAdminEmail(null);
      setError(null);
    } finally {
      setSigningOut(false);
    }
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#040D33] text-white px-4">
        <NearvoLogo variant="dark" size={44} showTagline animated />
        <div className="mt-8 flex items-center gap-2.5 text-sm text-slate-300">
          <Loader2 className="w-4 h-4 animate-spin text-[#FF007A]" />
          <span>Checking admin session...</span>
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#040D33] relative overflow-hidden px-4 py-10">
        {/* Ambient Brand Glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#8200D4]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#FF007A]/20 blur-3xl" />

        <div className="relative w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl border border-white/10 overflow-hidden">
            {/* Brand Header */}
            <div className="bg-[#040D33] px-8 pt-8 pb-7 text-center border-b border-white/10">
              <div className="flex justify-center">
                <NearvoLogo variant="dark" size={42} showTagline={false} animated={false} />
              </div>
              <span className="inline-block mt-3 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#8200D4]/35 text-amberGold border border-[#8200D4]/50">
                Admin Portal
              </span>
              <h1 className="mt-4 text-xl font-extrabold text-white">
                Sign in to Nearvo Admin
              </h1>
              <p className="mt-1 text-xs text-slate-300">
                Authorized administrators only
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSignIn} className="p-8 space-y-5">
              {!supabase && (
                <div className="flex items-start gap-2.5 rounded-xl bg-amberGold/15 border border-amberGold/40 px-4 py-3 text-xs font-medium text-[#040D33]">
                  <AlertCircle className="w-4 h-4 shrink-0 text-sunsetOrange mt-0.5" />
                  <span>
                    Supabase credentials are not configured yet. Add{" "}
                    <code className="font-semibold">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                    <code className="font-semibold">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
                    <code className="font-semibold">.env.local</code>.
                  </span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl bg-[#FF007A]/10 border border-[#FF007A]/30 px-4 py-3 text-xs font-semibold text-[#b80058]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#FF007A] mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-bold uppercase tracking-wider text-[#040D33] mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@nearvo.in"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-[#040D33] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#FF007A] focus:ring-2 focus:ring-[#FF007A]/20 transition"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-bold uppercase tracking-wider text-[#040D33] mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-[#040D33] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#FF007A] focus:ring-2 focus:ring-[#FF007A]/20 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#040D33] p-1 transition"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || !supabase}
                className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-bold text-white bg-[#FF007A] hover:bg-[#8200D4] disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-[#FF007A]/25 transition"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Live Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#f4f6fb]">
      {/* Deep Navy Sidebar (#040D33) */}
      <aside className="w-64 bg-navy text-white hidden md:flex flex-col justify-between p-6 shrink-0">
        <div>
          <Link href="/" className="block mb-8">
            <NearvoLogo variant="dark" size={34} animated={false} />
            <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded bg-electricPurple/40 text-amberGold">
              Admin Portal
            </span>
          </Link>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                    active
                      ? "bg-magenta text-white shadow-lg shadow-magenta/25"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 space-y-4">
          {adminEmail && (
            <p className="text-[11px] text-slate-400 truncate" title={adminEmail}>
              Signed in as <span className="text-slate-200 font-semibold">{adminEmail}</span>
            </p>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-white/10 hover:bg-magenta disabled:opacity-60 transition"
          >
            <LogOut className="w-4 h-4" />
            {signingOut ? "Signing out..." : "Sign Out"}
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Live Website
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
          <h2 className="font-bold text-navy">Nearvo Control Center</h2>
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-limeGreen" />
            <span className="text-xs font-semibold text-slate-600">Kerala Region · Live</span>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="md:hidden inline-flex items-center gap-1.5 ml-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-navy text-white hover:bg-magenta transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </header>
        <main className="p-6 md:p-8 flex-1">{children}</main>
      </div>
    </div>
  );
}
