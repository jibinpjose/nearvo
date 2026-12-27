import type { MetadataRoute } from "next";
import { KERALA_DISTRICTS } from "@/lib/locations";
import { CATEGORIES } from "@/lib/categories";
import { fetchApprovedListingsFromSupabase } from "@/lib/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nearvo.in";
  const { data: liveListings } = await fetchApprovedListingsFromSupabase();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/post-ad`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  const seoCategoryRoutes: MetadataRoute.Sitemap = KERALA_DISTRICTS.flatMap((d) =>
    CATEGORIES.map((cat) => {
      const hasListing = liveListings.some(
        (l) =>
          l.status === "approved" &&
          l.district.toLowerCase() === d.name.toLowerCase() &&
          l.category === cat.slug
      );
      return {
        url: `${baseUrl}/kerala/${d.slug}/${cat.slug}`,
        lastModified: new Date(),
        changeFrequency: "daily" as const,
        priority: hasListing ? 0.9 : 0.65,
      };
    })
  );

  const listingRoutes: MetadataRoute.Sitemap = liveListings.map((listing) => ({
    url: `${baseUrl}/listing/${listing.slug}`,
    lastModified: new Date(listing.createdAtIso),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...seoCategoryRoutes, ...listingRoutes];
}
