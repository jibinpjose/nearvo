import { Listing, SellerProfile, ShopAd } from "./types";
import { KERALA_DISTRICTS } from "./locations";
import { CATEGORIES } from "./categories";

export type { Listing, ShopAd, SellerProfile };
export { CATEGORIES };

export const KERALA_CITIES = [
  "All Kerala",
  ...KERALA_DISTRICTS.map((d) => d.name),
];

export const MOCK_SELLERS: SellerProfile[] = [];
export const MOCK_LISTINGS: Listing[] = [];
export const MOCK_SHOP_ADS: ShopAd[] = [];
