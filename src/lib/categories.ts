import { CategoryGroup } from "./types";

export interface CategoryDef {
  slug: string;
  name: string;
  nameMl: string;
  group: CategoryGroup;
  groupLabel: string;
  groupLabelMl: string;
  icon: string;
  /** Keywords (English & Malayalam) for search synonym matching */
  keywords: string[];
  formType: "vehicles" | "electronics" | "plots" | "tuition" | "services" | "general";
}

export const CATEGORIES: CategoryDef[] = [
  {
    slug: "used-electronics",
    name: "Used Electronics",
    nameMl: "ഇലക്ട്രോണിക്സ്",
    group: "product",
    groupLabel: "Classifieds",
    groupLabelMl: "ഉൽപ്പന്നങ്ങൾ",
    icon: "Smartphone",
    formType: "electronics",
    keywords: [
      "electronics",
      "mobile",
      "phone",
      "iphone",
      "samsung",
      "laptop",
      "tv",
      "fridge",
      "refrigerator",
      "washing machine",
      "ac",
      "air conditioner",
      "microwave",
      "gadget",
      "വാഷിംഗ് മെഷീൻ",
      "മൊബൈൽ",
      "ഫോൺ",
      "ലാപ്ടോപ്പ്",
      "ടിവി",
      "ഫ്രിഡ്ജ്",
      "ഇലക്ട്രോണിക്സ്",
    ],
  },
  {
    slug: "cars",
    name: "Cars",
    nameMl: "കാറുകൾ",
    group: "product",
    groupLabel: "Classifieds",
    groupLabelMl: "ഉൽപ്പന്നങ്ങൾ",
    icon: "Car",
    formType: "vehicles",
    keywords: [
      "car",
      "cars",
      "swift",
      "maruti",
      "hyundai",
      "tata",
      "toyota",
      "innova",
      "used car",
      "vehicle",
      "കാർ",
      "കാറുകൾ",
      "വാഹനം",
    ],
  },
  {
    slug: "bikes",
    name: "Bikes & Scooters",
    nameMl: "ബൈക്കുകൾ",
    group: "product",
    groupLabel: "Classifieds",
    groupLabelMl: "ഉൽപ്പന്നങ്ങൾ",
    icon: "Bike",
    formType: "vehicles",
    keywords: [
      "bike",
      "bikes",
      "scooter",
      "activa",
      "bullet",
      "royal enfield",
      "yamaha",
      "honda",
      "motorcycle",
      "ബൈക്ക്",
      "സ്കൂട്ടർ",
      "ബുള്ളറ്റ്",
    ],
  },
  {
    slug: "furniture",
    name: "Furniture",
    nameMl: "ഫർണിച്ചർ",
    group: "product",
    groupLabel: "Classifieds",
    groupLabelMl: "ഉൽപ്പന്നങ്ങൾ",
    icon: "Armchair",
    formType: "general",
    keywords: [
      "furniture",
      "sofa",
      "bed",
      "cot",
      "table",
      "chair",
      "cupboard",
      "wardrobe",
      "dining",
      "ഫർണിച്ചർ",
      "സോഫ",
      "കട്ടിൽ",
      "മേശ",
      "കസേര",
    ],
  },
  {
    slug: "plots",
    name: "Plots & Property",
    nameMl: "പ്ലോട്ട് / സ്ഥലം",
    group: "product",
    groupLabel: "Classifieds",
    groupLabelMl: "ഉൽപ്പന്നങ്ങൾ",
    icon: "MapPin",
    formType: "plots",
    keywords: [
      "plot",
      "plots",
      "land",
      "cent",
      "house",
      "villa",
      "property",
      "real estate",
      "flat",
      "rent",
      "സ്ഥലം",
      "പ്ലോട്ട്",
      "ഭൂമി",
      "വീട്",
      "സെന്റ്",
    ],
  },
  {
    slug: "tuition",
    name: "Tuition & Classes",
    nameMl: "ട്യൂഷൻ / ക്ലാസുകൾ",
    group: "service",
    groupLabel: "Local Services",
    groupLabelMl: "സേവനങ്ങൾ",
    icon: "GraduationCap",
    formType: "tuition",
    keywords: [
      "tuition",
      "tutor",
      "teacher",
      "coaching",
      "maths",
      "science",
      "english",
      "dance",
      "music",
      "violin",
      "guitar",
      "karate",
      "class",
      "classes",
      "ട്യൂഷൻ",
      "ടീച്ചർ",
      "ക്ലാസ്",
      "ഡാൻസ്",
      "സംഗീതം",
      "പാട്ട്",
    ],
  },
  {
    slug: "plumber",
    name: "Plumbers",
    nameMl: "പ്ലംബർ",
    group: "service",
    groupLabel: "Local Services",
    groupLabelMl: "സേവനങ്ങൾ",
    icon: "Wrench",
    formType: "services",
    keywords: [
      "plumber",
      "plumbing",
      "pipe",
      "leak",
      "motor",
      "tank",
      "bathroom",
      "പ്ലംബർ",
      "പൈപ്പ്",
      "പ്ലംബിംഗ്",
    ],
  },
  {
    slug: "electrician",
    name: "Electricians",
    nameMl: "ഇലക്ട്രീഷ്യൻ",
    group: "service",
    groupLabel: "Local Services",
    groupLabelMl: "സേവനങ്ങൾ",
    icon: "Zap",
    formType: "services",
    keywords: [
      "electrician",
      "electrical",
      "wiring",
      "inverter",
      "fan",
      "switch",
      "ac repair",
      "ഇലക്ട്രീഷ്യൻ",
      "വയറിംഗ്",
    ],
  },
  {
    slug: "home-nurse",
    name: "Home Nurse",
    nameMl: "ഹോം നഴ്സ്",
    group: "service",
    groupLabel: "Local Services",
    groupLabelMl: "സേവനങ്ങൾ",
    icon: "HeartPulse",
    formType: "services",
    keywords: [
      "home nurse",
      "nurse",
      "elder care",
      "patient care",
      "caretaker",
      "baby care",
      "ഹോം നഴ്സ്",
      "നഴ്സ്",
      "രോഗി പരിചരണം",
    ],
  },
  {
    slug: "cook",
    name: "Cook & Catering",
    nameMl: "കുക്ക് / പാചകം",
    group: "service",
    groupLabel: "Local Services",
    groupLabelMl: "സേവനങ്ങൾ",
    icon: "Utensils",
    formType: "services",
    keywords: [
      "cook",
      "catering",
      "chef",
      "maid",
      "food",
      "sadya",
      "പാചകം",
      "കുക്ക്",
      "കാറ്ററിംഗ്",
      "സദ്യ",
    ],
  },
  {
    slug: "driver",
    name: "Drivers",
    nameMl: "ഡ്രൈവർ",
    group: "service",
    groupLabel: "Local Services",
    groupLabelMl: "സേവനങ്ങൾ",
    icon: "Navigation",
    formType: "services",
    keywords: [
      "driver",
      "acting driver",
      "chauffeur",
      "taxi",
      "cab",
      "ഡ്രൈവർ",
      "ആക്ടിംഗ് ഡ്രൈവർ",
    ],
  },
];

export function getCategory(slug: string): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

/**
 * Match a user search query against English & Malayalam category synonyms.
 * Returns matching category slugs (e.g. "വാഷിംഗ് മെഷീൻ" -> ["used-electronics"]).
 */
export function matchCategorySynonyms(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const matched = new Set<string>();
  for (const cat of CATEGORIES) {
    if (
      cat.name.toLowerCase().includes(q) ||
      cat.nameMl.toLowerCase().includes(q) ||
      cat.slug.includes(q) ||
      cat.keywords.some((kw) => {
        const lkw = kw.toLowerCase();
        return lkw.includes(q) || q.includes(lkw);
      })
    ) {
      matched.add(cat.slug);
    }
  }
  return Array.from(matched);
}
