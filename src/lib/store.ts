import {
  Language,
  Listing,
  ListingStatus,
  ReportItem,
  ReportReason,
  SellerProfile,
} from "./types";
import { MOCK_LISTINGS, MOCK_SELLERS } from "./data";
import { MODERATION_CONFIG, evaluateListingModeration } from "./moderation";

const KEYS = {
  listings: "nearvo_listings_v1",
  reports: "nearvo_reports_v1",
  user: "nearvo_otp_user_v1",
  sellers: "nearvo_sellers_v1",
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

/**
 * Single data-access layer for Nearvo.
 * Currently backed by MOCK_LISTINGS + localStorage so everything works offline/in demo.
 * Replace internals with Supabase / REST API calls when ready — UI components stay unchanged.
 */
export const nearvoStore = {
  getAllListings(): Listing[] {
    const saved = readJson<Listing[] | null>(KEYS.listings, null);
    if (!saved) return MOCK_LISTINGS;
    return saved;
  },

  /** Only approved, non-sold, non-expired listings appear in search/browse */
  getActiveListings(): Listing[] {
    return this.getAllListings().filter(
      (l) => l.status === "approved" && !isListingExpired(l)
    );
  },

  getListingBySlug(slug: string): Listing | undefined {
    return this.getAllListings().find((l) => l.slug === slug);
  },

  getListingsBySeller(sellerId: string, includeInactive = false): Listing[] {
    return this.getAllListings().filter(
      (l) =>
        l.sellerId === sellerId &&
        (includeInactive || (l.status === "approved" && !isListingExpired(l)))
    );
  },

  saveAllListings(list: Listing[]): void {
    writeJson(KEYS.listings, list);
  },

  createListing(
    input: Omit<
      Listing,
      "id" | "slug" | "status" | "isFeatured" | "createdAt" | "createdAtIso" | "expiresAtIso"
    >
  ): { listing: Listing; moderationNote?: string } {
    const existing = this.getAllListings();
    const mod = evaluateListingModeration(
      { title: input.title, description: input.description, phone: input.phone },
      existing
    );

    const now = new Date();
    const expires = new Date(
      now.getTime() + MODERATION_CONFIG.AD_EXPIRY_DAYS * 86400000
    );
    const id = `lst-${Date.now()}`;
    const slug = `${slugify(input.title)}-${Math.random().toString(36).slice(2, 6)}`;

    const listing: Listing = {
      ...input,
      id,
      slug,
      status: mod.status,
      isFeatured: false,
      moderationNote: mod.note,
      isSample: false,
      createdAt: "Just now",
      createdAtIso: now.toISOString(),
      expiresAtIso: expires.toISOString(),
    };

    const updated = [listing, ...existing];
    this.saveAllListings(updated);

    // Ensure seller profile exists in seller directory
    const sellers = this.getSellers();
    if (!sellers.find((s) => s.id === listing.sellerId)) {
      sellers.unshift({
        id: listing.sellerId,
        name: listing.sellerName,
        phone: listing.phone,
        district: listing.district,
        area: listing.area,
        memberSinceIso: now.toISOString(),
        verified: false,
        isSample: false,
      });
      writeJson(KEYS.sellers, sellers);
    }

    return { listing, moderationNote: mod.note };
  },

  updateListing(id: string, patch: Partial<Listing>): Listing[] {
    const next = this.getAllListings().map((item) =>
      item.id === id ? { ...item, ...patch } : item
    );
    this.saveAllListings(next);
    return next;
  },

  setListingStatus(id: string, status: ListingStatus): Listing[] {
    return this.updateListing(id, { status });
  },

  markAsSold(id: string): Listing[] {
    return this.updateListing(id, { status: "sold" });
  },

  renewListing(id: string): Listing[] {
    const expiresAtIso = new Date(
      Date.now() + MODERATION_CONFIG.AD_EXPIRY_DAYS * 86400000
    ).toISOString();
    return this.updateListing(id, { status: "approved", expiresAtIso });
  },

  deleteListing(id: string): Listing[] {
    const next = this.getAllListings().filter((item) => item.id !== id);
    this.saveAllListings(next);
    return next;
  },

  // Sellers
  getSellers(): SellerProfile[] {
    return readJson<SellerProfile[] | null>(KEYS.sellers, null) || MOCK_SELLERS;
  },

  getSellerById(id: string): SellerProfile | undefined {
    const fromStore = this.getSellers().find((s) => s.id === id);
    if (fromStore) return fromStore;
    const fromListing = this.getAllListings().find((l) => l.sellerId === id);
    if (!fromListing) return undefined;
    return {
      id: fromListing.sellerId,
      name: fromListing.sellerName,
      phone: fromListing.phone,
      district: fromListing.district,
      area: fromListing.area,
      memberSinceIso: fromListing.createdAtIso,
      verified: fromListing.verified,
      isSample: fromListing.isSample,
    };
  },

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
    const sellers = this.getSellers();
    const idx = sellers.findIndex((s) => s.id === profile.id);
    if (idx >= 0) {
      sellers[idx] = profile;
    } else {
      sellers.unshift(profile);
    }
    writeJson(KEYS.sellers, sellers);
  },

  signOutUser(): void {
    if (!isBrowser()) return;
    window.localStorage.removeItem(KEYS.user);
  },
};
