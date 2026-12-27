import {
  Language,
  Listing,
  ListingStatus,
  ReportItem,
  ReportReason,
  SellerProfile,
} from "./types";
import { MODERATION_CONFIG } from "./moderation";
import { getCategory } from "./categories";
import { findCoords } from "./locations";
import { supabase } from "./supabase";

const KEYS = {
  reports: "nearvo_reports_v1",
  user: "nearvo_otp_user_v1",
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/** Check if a listing has passed its 30-day expiry date */
export function isListingExpired(listing: Listing): boolean {
  return new Date(listing.expiresAtIso).getTime() <= Date.now();
}

export function daysUntilExpiry(expiresAtIso: string): number {
  const diffMs = new Date(expiresAtIso).getTime() - Date.now();
  return Math.max(0, Math.ceil(diffMs / 86400000));
}

export function timeAgo(isoDate: string, lang: Language = "en"): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(isoDate).getTime()) / 1000));
  if (diffSec < 60) return lang === "ml" ? "ഇപ്പോൾ" : "Just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return lang === "ml" ? `${mins} മിനിറ്റ് മുമ്പ്` : `${mins} min${mins === 1 ? "" : "s"} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return lang === "ml" ? `${hrs} മണിക്കൂർ മുമ്പ്` : `${hrs} hour${hrs === 1 ? "" : "s"} ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return lang === "ml" ? "ഇന്നലെ" : "Yesterday";
  if (days < 30) return lang === "ml" ? `${days} ദിവസം മുമ്പ്` : `${days} days ago`;
  const months = Math.floor(days / 30);
  return lang === "ml" ? `${months} മാസം മുമ്പ്` : `${months} month${months === 1 ? "" : "s"} ago`;
}

export function formatInrPrice(price: number, unit?: string): string {
  const formatted = `₹${Number(price || 0).toLocaleString("en-IN")}`;
  return unit ? `${formatted} ${unit}` : formatted;
}

export function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 60) || "nearvo-listing"
  );
}

export function generateUniqueSlug(title: string): string {
  const base = slugify(title);
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 6);
  return `${base}-${ts}-${rand}`;
}

/** Row shape matching `public.listings` in Supabase */
export interface DbListingRow {
  id: string;
  user_id?: string | null;
  title: string;
  slug: string;
  description?: string | null;
  category: string;
  city: string;
  area?: string | null;
  price?: number | null;
  price_label?: string | null;
  phone?: string | null;
  images?: string[] | null;
  status: ListingStatus;
  is_featured?: boolean | null;
  created_at: string;
}

export interface DbListingInsert {
  user_id?: string | null;
  title: string;
  slug: string;
  description?: string | null;
  category: string;
  city: string;
  area?: string | null;
  price?: number | null;
  price_label?: string | null;
  phone?: string | null;
  images?: string[];
  status: ListingStatus;
  is_featured?: boolean;
}

export function mapDbListingToListing(row: DbListingRow): Listing {
  const category = getCategory(row.category);
  const area = row.area ?? "";
  const city = row.city ?? "";
  const coords = findCoords(city, area);
  const price = Number(row.price ?? 0);
  const phone = row.phone ?? "";
  const digits = phone.replace(/\D/g, "");
  const whatsapp = digits.length === 10 ? `91${digits}` : digits || undefined;
  const createdAtIso = row.created_at || new Date().toISOString();
  const expiresAtIso = new Date(
    new Date(createdAtIso).getTime() + MODERATION_CONFIG.AD_EXPIRY_DAYS * 86400000
  ).toISOString();

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description ?? "",
    category: row.category,
    categoryLabel: category?.name ?? row.category,
    district: city,
    city,
    area,
    lat: coords.lat,
    lng: coords.lng,
    price,
    priceLabel: row.price_label || formatInrPrice(price),
    images: Array.isArray(row.images) ? row.images : [],
    phone,
    whatsapp,
    status: row.status,
    isFeatured: Boolean(row.is_featured),
    sellerId: row.user_id ?? "",
    sellerName: "Nearvo Seller",
    sellerType: category?.group === "service" ? "Service Provider" : "Individual",
    verified: false,
    isSample: false,
    createdAt: timeAgo(createdAtIso),
    createdAtIso,
    expiresAtIso,
  };
}

export const SUPABASE_NOT_CONFIGURED_ERROR =
  "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.";

export async function fetchAllListingsFromSupabase(): Promise<{
  data: Listing[];
  error: string | null;
}> {
  if (!supabase) {
    return { data: [], error: SUPABASE_NOT_CONFIGURED_ERROR };
  }
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return { data: [], error: error.message };
  }
  return {
    data: ((data as DbListingRow[] | null) ?? []).map(mapDbListingToListing),
    error: null,
  };
}

export async function fetchApprovedListingsFromSupabase(): Promise<{
  data: Listing[];
  error: string | null;
}> {
  if (!supabase) {
    return { data: [], error: SUPABASE_NOT_CONFIGURED_ERROR };
  }
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error) {
    return { data: [], error: error.message };
  }
  return {
    data: ((data as DbListingRow[] | null) ?? [])
      .map(mapDbListingToListing)
      .filter((l) => !isListingExpired(l)),
    error: null,
  };
}

export async function fetchListingBySlugFromSupabase(slug: string): Promise<{
  data: Listing | null;
  error: string | null;
}> {
  if (!supabase) {
    return { data: null, error: SUPABASE_NOT_CONFIGURED_ERROR };
  }
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    return { data: null, error: error.message };
  }
  return {
    data: data ? mapDbListingToListing(data as DbListingRow) : null,
    error: null,
  };
}

export async function fetchListingsBySellerFromSupabase(
  userId: string,
  includeInactive = false
): Promise<{ data: Listing[]; error: string | null }> {
  if (!supabase) {
    return { data: [], error: SUPABASE_NOT_CONFIGURED_ERROR };
  }
  let query = supabase
    .from("listings")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (!includeInactive) {
    query = query.eq("status", "approved");
  }

  const { data, error } = await query;
  if (error) {
    return { data: [], error: error.message };
  }
  const mapped = ((data as DbListingRow[] | null) ?? []).map(mapDbListingToListing);
  return {
    data: includeInactive ? mapped : mapped.filter((l) => !isListingExpired(l)),
    error: null,
  };
}

export async function insertListingToSupabase(
  payload: DbListingInsert
): Promise<{ data: Listing | null; error: string | null }> {
  if (!supabase) {
    return { data: null, error: SUPABASE_NOT_CONFIGURED_ERROR };
  }
  const { data, error } = await supabase
    .from("listings")
    .insert(payload)
    .select("*")
    .single();

  if (error) {
    return { data: null, error: error.message };
  }
  return { data: mapDbListingToListing(data as DbListingRow), error: null };
}

export async function updateListingInSupabase(
  id: string,
  patch: Partial<Pick<DbListingRow, "title" | "description" | "price" | "price_label" | "status" | "is_featured">>
): Promise<{ data: Listing | null; error: string | null }> {
  if (!supabase) {
    return { data: null, error: SUPABASE_NOT_CONFIGURED_ERROR };
  }
  const { data, error } = await supabase
    .from("listings")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return { data: null, error: error.message };
  }
  return { data: mapDbListingToListing(data as DbListingRow), error: null };
}

export async function deleteListingFromSupabase(
  id: string
): Promise<{ error: string | null }> {
  if (!supabase) {
    return { error: SUPABASE_NOT_CONFIGURED_ERROR };
  }
  const { error } = await supabase.from("listings").delete().eq("id", id);
  return { error: error ? error.message : null };
}

/**
 * Local session / report helpers (listings are ALWAYS fetched from Supabase — never mock or localStorage).
 */
export const nearvoStore = {
  // Reports
  getReports(): ReportItem[] {
    return readJson<ReportItem[]>(KEYS.reports, []);
  },

  addReport(input: {
    listingId: string;
    listingSlug: string;
    listingTitle: string;
    reason: ReportReason;
    note?: string;
  }): ReportItem {
    const report: ReportItem = {
      id: `rpt-${Date.now()}`,
      ...input,
      createdAtIso: new Date().toISOString(),
      status: "open",
    };
    const next = [report, ...this.getReports()];
    writeJson(KEYS.reports, next);
    return report;
  },

  updateReportStatus(id: string, status: "open" | "dismissed" | "resolved"): ReportItem[] {
    const next = this.getReports().map((r) => (r.id === id ? { ...r, status } : r));
    writeJson(KEYS.reports, next);
    return next;
  },

  // OTP Seller Session (plugs into /api/otp)
  getCurrentUser(): SellerProfile | null {
    return readJson<SellerProfile | null>(KEYS.user, null);
  },

  setCurrentUser(profile: SellerProfile): void {
    writeJson(KEYS.user, profile);
  },

  signOutUser(): void {
    if (!isBrowser()) return;
    window.localStorage.removeItem(KEYS.user);
  },
};
