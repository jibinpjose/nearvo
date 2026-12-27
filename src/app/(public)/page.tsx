import React from "react";
import { HomeMarketplace } from "@/components/HomeMarketplace";

export default function HomePage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nearvo.in";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Nearvo",
      url: baseUrl,
      logo: `${baseUrl}/icon.svg`,
      description:
        "Kerala's hyperlocal classifieds and local services marketplace — Everything Nearby. All in One Place.",
      areaServed: {
        "@type": "State",
        name: "Kerala",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Nearvo",
      url: baseUrl,
      inLanguage: ["en-IN", "ml-IN"],
      potentialAction: {
        "@type": "SearchAction",
        target: `${baseUrl}/?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeMarketplace />
    </>
  );
}
