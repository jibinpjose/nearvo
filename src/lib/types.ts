export type Language = "en" | "ml";

export type CategoryGroup = "product" | "service";

export type ListingStatus = "pending" | "approved" | "rejected" | "sold" | "expired";

export type ItemCondition = "new" | "used";

export type ReportReason =
  | "fake"
  | "scam"
  | "wrong_category"
  | "sold_already"
  | "offensive";

export interface ListingAttributes {
  // Cars / Bikes
  year?: string;
  kmDriven?: string;
  fuel?: string;
  transmission?: string;
  ownerCount?: string;

  // Mobiles / Electronics
  brand?: string;
  model?: string;
  storageRam?: string;
  billBox?: "yes" | "no";

  // Plots / Property
  areaSize?: string;
  areaUnit?: "cent" | "sqft";
  roadAccess?: string;
  propertyType?: string;

  // Tuition / Classes
  subject?: string;
  classLevel?: string;
  mode?: "online" | "offline" | "both";
  feePerMonth?: string;

  // Services
  experienceYears?: string;
  chargeType?: "per_visit" | "per_day" | "per_month" | "per_shift";
  serviceAreas?: string;
}

export interface Listing {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  district: string;
  city: string; // Kept equal to district display name for compatibility
  area: string;
  lat: number;
  lng: number;
  price: number;
  priceLabel: string;
  condition?: ItemCondition;
  images: string[];
  phone: string;
  whatsapp?: string;
  status: ListingStatus;
  isFeatured: boolean;
  sellerId: string;
  sellerName: string;
  sellerType: "Individual" | "Shop" | "Service Provider";
  verified?: boolean; // ONLY display verified badge when explicitly true
  isSample?: boolean;
  moderationNote?: string;
  attributes?: ListingAttributes;
  createdAt: string; // Human fallback for backwards compat
  createdAtIso: string;
  expiresAtIso: string;
}

export interface SellerProfile {
  id: string;
  name: string;
  phone: string;
  district: string;
  area: string;
  memberSinceIso: string;
  verified?: boolean;
  isSample?: boolean;
}

export interface ReportItem {
  id: string;
  listingId: string;
  listingSlug: string;
  listingTitle: string;
  reason: ReportReason;
  note?: string;
  createdAtIso: string;
  status: "open" | "dismissed" | "resolved";
}

export interface ShopAd {
  id: string;
  shopName: string;
  city: string;
  tagline: string;
  ctaLabel: string;
  targetUrl: string;
  active: boolean;
  expiresAt: string;
  isSample?: boolean;
}

export interface UserLocation {
  lat: number;
  lng: number;
  label: string;
  districtSlug: string;
  isGps: boolean;
}
