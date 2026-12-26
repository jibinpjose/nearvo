import type { MetadataRoute } from "next";
import { KERALA_DISTRICTS } from "@/lib/locations";
import { CATEGORIES } from "@/lib/categories";
import { MOCK_LISTINGS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nearvo.in";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/post-ad`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/login`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];

  const seoCategoryRoutes: MetadataRoute.Sitemap = KERALA_DISTRICTS.flatMap((d) =>
    CATEGORIES.map((cat) => ({
      url: `${baseUrl}/kerala/${d.slug}/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.85,
    }))
  );

  const listingRoutes: MetadataRoute.Sitemap = MOCK_LISTINGS.filter(
    (l) => l.status === "approved"
  ).map((listing) => ({
    url: `${baseUrl}/listing/${listing.slug}`,
    lastModified: new Date(listing.createdAtIso),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...seoCategoryRoutes, ...listingRoutes];
}
