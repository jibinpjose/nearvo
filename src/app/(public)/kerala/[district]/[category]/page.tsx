import React from "react";
import type { Metadata } from "next";
import { findDistrict, normalizeDistrictSlug } from "@/lib/locations";
import { getCategory } from "@/lib/categories";
import { CategorySeoClient } from "@/components/CategorySeoClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ district: string; category: string }>;
}): Promise<Metadata> {
  const { district, category } = await params;
  const distObj = findDistrict(district);
  const catObj = getCategory(category);
  const distName = distObj ? distObj.name : district.charAt(0).toUpperCase() + district.slice(1);
  const catName = catObj ? catObj.name : category;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nearvo.in";

  return {
    title: `${catName} in ${distName}, Kerala`,
    description: `Browse ${catName.toLowerCase()} listings and local providers in ${distName}, Kerala on Nearvo (nearvo.in). Sort by nearest distance and post free ads.`,
    alternates: {
      canonical: `/kerala/${normalizeDistrictSlug(district)}/${category}`,
    },
    openGraph: {
      title: `${catName} in ${distName} | Nearvo Kerala`,
      description: `Buy, sell or hire ${catName.toLowerCase()} near you in ${distName}, Kerala.`,
      url: `${baseUrl}/kerala/${normalizeDistrictSlug(district)}/${category}`,
      siteName: "Nearvo",
      type: "website",
    },
  };
}

export default async function KeralaDistrictCategoryPage({
  params,
}: {
  params: Promise<{ district: string; category: string }>;
}) {
  const { district, category } = await params;
  const normalized = normalizeDistrictSlug(district);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nearvo.in";
  const distName = findDistrict(normalized)?.name || normalized;
  const catName = getCategory(category)?.name || category;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Nearvo", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "Kerala", item: `${baseUrl}/kerala/${normalized}/${category}` },
      { "@type": "ListItem", position: 3, name: `${catName} in ${distName}`, item: `${baseUrl}/kerala/${normalized}/${category}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategorySeoClient districtSlug={normalized} categorySlug={category} />
    </>
  );
}
