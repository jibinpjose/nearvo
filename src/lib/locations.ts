export interface KeralaTown {
  name: string;
  nameMl: string;
  lat: number;
  lng: number;
}

export interface KeralaDistrict {
  slug: string;
  name: string;
  nameMl: string;
  lat: number;
  lng: number;
  towns: KeralaTown[];
}

export const KERALA_DISTRICTS: KeralaDistrict[] = [
  {
    slug: "thiruvananthapuram",
    name: "Thiruvananthapuram",
    nameMl: "തിരുവനന്തപുരം",
    lat: 8.5241,
    lng: 76.9366,
    towns: [
      { name: "Kazhakkoottam", nameMl: "കഴക്കൂട്ടം", lat: 8.5686, lng: 76.8731 },
      { name: "Pattom", nameMl: "പട്ടം", lat: 8.5192, lng: 76.9422 },
      { name: "Neyyattinkara", nameMl: "നെയ്യാറ്റിൻകര", lat: 8.4016, lng: 77.087 },
      { name: "Attingal", nameMl: "ആറ്റിങ്ങൽ", lat: 8.6987, lng: 76.8152 },
    ],
  },
  {
    slug: "kollam",
    name: "Kollam",
    nameMl: "കൊല്ലം",
    lat: 8.8932,
    lng: 76.6141,
    towns: [
      { name: "Chinnakada", nameMl: "ചിന്നക്കട", lat: 8.8879, lng: 76.5919 },
      { name: "Karunagappally", nameMl: "കരുനാഗപ്പള്ളി", lat: 9.0548, lng: 76.5356 },
      { name: "Kottarakkara", nameMl: "കൊട്ടാരക്കര", lat: 9.0056, lng: 76.783 },
    ],
  },
  {
    slug: "pathanamthitta",
    name: "Pathanamthitta",
    nameMl: "പത്തനംതിട്ട",
    lat: 9.2648,
    lng: 76.787,
    towns: [
      { name: "Thiruvalla", nameMl: "തിരുവല്ല", lat: 9.3853, lng: 76.5748 },
      { name: "Adoor", nameMl: "അടൂർ", lat: 9.1525, lng: 76.7356 },
      { name: "Kozhencherry", nameMl: "കോഴഞ്ചേരി", lat: 9.3365, lng: 76.7097 },
    ],
  },
  {
    slug: "alappuzha",
    name: "Alappuzha",
    nameMl: "ആലപ്പുഴ",
    lat: 9.4981,
    lng: 76.3388,
    towns: [
      { name: "Cherthala", nameMl: "ചേർത്തല", lat: 9.6836, lng: 76.3364 },
      { name: "Kayamkulam", nameMl: "കായംകുളം", lat: 9.1806, lng: 76.5015 },
      { name: "Mavelikkara", nameMl: "മാവേലിക്കര", lat: 9.2546, lng: 76.5446 },
    ],
  },
  {
    slug: "kottayam",
    name: "Kottayam",
    nameMl: "കോട്ടയം",
    lat: 9.5916,
    lng: 76.5222,
    towns: [
      { name: "Kanjikuzhy", nameMl: "കഞ്ഞിക്കുഴി", lat: 9.5896, lng: 76.5469 },
      { name: "Changanassery", nameMl: "ചങ്ങനാശ്ശേരി", lat: 9.4426, lng: 76.5364 },
      { name: "Pala", nameMl: "പാലാ", lat: 9.7131, lng: 76.6824 },
      { name: "Ettumanoor", nameMl: "ഏറ്റുമാനൂർ", lat: 9.6716, lng: 76.5608 },
    ],
  },
  {
    slug: "idukki",
    name: "Idukki",
    nameMl: "ഇടുക്കി",
    lat: 9.9189,
    lng: 77.1025,
    towns: [
      { name: "Thodupuzha", nameMl: "തൊടുപുഴ", lat: 9.8959, lng: 76.7184 },
      { name: "Munnar", nameMl: "മൂന്നാർ", lat: 10.0889, lng: 77.0595 },
      { name: "Kattappana", nameMl: "കട്ടപ്പന", lat: 9.7568, lng: 77.1167 },
    ],
  },
  {
    slug: "ernakulam",
    name: "Ernakulam",
    nameMl: "എറണാകുളം",
    lat: 9.9816,
    lng: 76.2999,
    towns: [
      { name: "Kochi", nameMl: "കൊച്ചി", lat: 9.9312, lng: 76.2673 },
      { name: "Edappally", nameMl: "ഇടപ്പള്ളി", lat: 10.0261, lng: 76.3125 },
      { name: "Kakkanad", nameMl: "കാക്കനാട്", lat: 10.0159, lng: 76.3419 },
      { name: "Aluva", nameMl: "ആലുവ", lat: 10.1004, lng: 76.357 },
      { name: "Perumbavoor", nameMl: "പെരുമ്പാവൂർ", lat: 10.1076, lng: 76.477 },
    ],
  },
  {
    slug: "thrissur",
    name: "Thrissur",
    nameMl: "തൃശ്ശൂർ",
    lat: 10.5276,
    lng: 76.2144,
    towns: [
      { name: "Punkunnam", nameMl: "പൂങ്കുന്നം", lat: 10.5372, lng: 76.2007 },
      { name: "Chalakudy", nameMl: "ചാലക്കുടി", lat: 10.307, lng: 76.3341 },
      { name: "Guruvayur", nameMl: "ഗുരുവായൂർ", lat: 10.594, lng: 76.0411 },
      { name: "Irinjalakuda", nameMl: "ഇരിങ്ങാലക്കുട", lat: 10.3435, lng: 76.2104 },
    ],
  },
  {
    slug: "palakkad",
    name: "Palakkad",
    nameMl: "പാലക്കാട്",
    lat: 10.7867,
    lng: 76.6548,
    towns: [
      { name: "Ottapalam", nameMl: "ഒറ്റപ്പാലം", lat: 10.772, lng: 76.3765 },
      { name: "Shornur", nameMl: "ഷൊർണൂർ", lat: 10.7586, lng: 76.271 },
      { name: "Chittur", nameMl: "ചിറ്റൂർ", lat: 10.7003, lng: 76.7438 },
    ],
  },
  {
    slug: "malappuram",
    name: "Malappuram",
    nameMl: "മലപ്പുറം",
    lat: 11.051,
    lng: 76.0711,
    towns: [
      { name: "Manjeri", nameMl: "മഞ്ചേരി", lat: 11.1202, lng: 76.1199 },
      { name: "Perinthalmanna", nameMl: "പെരിന്തൽമണ്ണ", lat: 10.976, lng: 76.2254 },
      { name: "Tirur", nameMl: "തിരൂർ", lat: 10.9167, lng: 75.9245 },
      { name: "Kottakkal", nameMl: "കോട്ടക്കൽ", lat: 10.9999, lng: 76.0044 },
      { name: "Nilambur", nameMl: "നിലമ്പൂർ", lat: 11.2794, lng: 76.225 },
    ],
  },
  {
    slug: "kozhikode",
    name: "Kozhikode",
    nameMl: "കോഴിക്കോട്",
    lat: 11.2588,
    lng: 75.7804,
    towns: [
      { name: "Nadakkavu", nameMl: "നടക്കാവ്", lat: 11.2747, lng: 75.7745 },
      { name: "Mavoor Road", nameMl: "മാവൂർ റോഡ്", lat: 11.2586, lng: 75.7924 },
      { name: "Vadakara", nameMl: "വടകര", lat: 11.6085, lng: 75.5917 },
      { name: "Ramanattukara", nameMl: "രാമനാട്ടുകര", lat: 11.181, lng: 75.8691 },
    ],
  },
  {
    slug: "wayanad",
    name: "Wayanad",
    nameMl: "വയനാട്",
    lat: 11.6854,
    lng: 76.132,
    towns: [
      { name: "Kalpetta", nameMl: "കൽപ്പറ്റ", lat: 11.6103, lng: 76.0828 },
      { name: "Sulthan Bathery", nameMl: "സുൽത്താൻ ബത്തേരി", lat: 11.6626, lng: 76.262 },
      { name: "Mananthavady", nameMl: "മാനന്തവാടി", lat: 11.8014, lng: 76.0044 },
    ],
  },
  {
    slug: "kannur",
    name: "Kannur",
    nameMl: "കണ്ണൂർ",
    lat: 11.8745,
    lng: 75.3704,
    towns: [
      { name: "Thalassery", nameMl: "തലശ്ശേരി", lat: 11.7491, lng: 75.489 },
      { name: "Payyanur", nameMl: "പയ്യന്നൂർ", lat: 12.1045, lng: 75.207 },
      { name: "Taliparamba", nameMl: "തളിപ്പറമ്പ്", lat: 12.0448, lng: 75.362 },
    ],
  },
  {
    slug: "kasaragod",
    name: "Kasaragod",
    nameMl: "കാസർഗോഡ്",
    lat: 12.4996,
    lng: 74.9869,
    towns: [
      { name: "Kanhangad", nameMl: "കാഞ്ഞങ്ങാട്", lat: 12.3116, lng: 75.0913 },
      { name: "Uppala", nameMl: "ഉപ്പള", lat: 12.6693, lng: 74.9096 },
      { name: "Nileshwaram", nameMl: "നീലേശ്വരം", lat: 12.2561, lng: 75.1342 },
    ],
  },
];

// Friendly aliases (e.g. /kochi/... maps to ernakulam)
export const CITY_ALIASES: Record<string, string> = {
  kochi: "ernakulam",
  cochin: "ernakulam",
  trivandrum: "thiruvananthapuram",
  calicut: "kozhikode",
  trichur: "thrissur",
  alleppey: "alappuzha",
  quilon: "kollam",
  cannanore: "kannur",
};

export function normalizeDistrictSlug(input: string): string {
  const lower = input.toLowerCase().trim();
  return CITY_ALIASES[lower] || lower;
}

export function findDistrict(input: string): KeralaDistrict | undefined {
  const slug = normalizeDistrictSlug(input);
  return KERALA_DISTRICTS.find(
    (d) => d.slug === slug || d.name.toLowerCase() === slug
  );
}

export function findCoords(districtName: string, areaName?: string): { lat: number; lng: number } {
  const district = findDistrict(districtName);
  if (!district) {
    return { lat: 10.8505, lng: 76.2711 }; // Kerala center fallback
  }
  if (areaName) {
    const lowerArea = areaName.toLowerCase().trim();
    const town = district.towns.find(
      (t) => t.name.toLowerCase() === lowerArea || t.nameMl === areaName.trim()
    );
    if (town) return { lat: town.lat, lng: town.lng };
  }
  return { lat: district.lat, lng: district.lng };
}

/** Haversine distance in kilometers */
export function distanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(km: number): string {
  if (km < 1) return "< 1 km";
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km)} km`;
}

export function findNearestPlace(lat: number, lng: number): {
  district: KeralaDistrict;
  label: string;
} {
  let bestDistrict = KERALA_DISTRICTS[0];
  let bestLabel = KERALA_DISTRICTS[0].name;
  let bestDist = Infinity;

  for (const d of KERALA_DISTRICTS) {
    const dd = distanceKm(lat, lng, d.lat, d.lng);
    if (dd < bestDist) {
      bestDist = dd;
      bestDistrict = d;
      bestLabel = d.name;
    }
    for (const town of d.towns) {
      const td = distanceKm(lat, lng, town.lat, town.lng);
      if (td < bestDist) {
        bestDist = td;
        bestDistrict = d;
        bestLabel = `${town.name}, ${d.name}`;
      }
    }
  }

  return { district: bestDistrict, label: bestLabel };
}
