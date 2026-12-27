import React from "react";
import type { Metadata } from "next";
import { MOCK_LISTINGS } from "@/lib/data";
import { ListingDetailClient } from "@/components/ListingDetailClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = MOCK_LISTINGS.find((l) => l.slug === slug);

  if (!listing) {
    return {
      title: "Listing on Nearvo Kerala",
      description: "Browse local classifieds and services across Kerala on nearvo.in.",
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nearvo.in";
  const image = listing.images?.[0]
    ? listing.images[0].startsWith("http")
      ? listing.images[0]
      : `${baseUrl}${listing.images[0]}`
    : `${baseUrl}/samples/service.svg`;

  const desc = `${listing.priceLabel} · ${listing.area}, ${listing.district} — ${listing.description.slice(0, 140)}`;

  return {
    title: `${listing.title} — ${listing.priceLabel}`,
    description: desc,
    alternates: {
      canonical: `/listing/${listing.slug}`,
    },
    openGraph: {
      title: `${listing.title} | ${listing.priceLabel}`,
      description: desc,
      url: `${baseUrl}/listing/${listing.slug}`,
      siteName: "Nearvo",
      type: "article",
      images: [{ url: image, width: 800, height: 500, alt: listing.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${listing.title} | ${listing.priceLabel}`,
      description: desc,
      images: [image],
    },
  };
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initialListing = MOCK_LISTINGS.find((l) => l.slug === slug) || null;
  return <ListingDetailClient slug={slug} initialListing={initialListing} />;
}
