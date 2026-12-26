import { redirect } from "next/navigation";
import { normalizeDistrictSlug } from "@/lib/locations";

/**
 * Keeps legacy /<city>/<category> links working by redirecting to
 * the SEO URL pattern /kerala/<district>/<category>.
 */
export default async function LegacyCityCategoryRedirect({
  params,
}: {
  params: Promise<{ city: string; category: string }>;
}) {
  const { city, category } = await params;
  redirect(`/kerala/${normalizeDistrictSlug(city)}/${category}`);
}
