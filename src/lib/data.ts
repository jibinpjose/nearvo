export interface Listing {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  city: string;
  area: string;
  price: number;
  priceLabel: string;
  phone: string;
  status: "pending" | "approved" | "rejected";
  isFeatured: boolean;
  sellerName: string;
  sellerType: "Individual" | "Verified Shop" | "Service Provider";
  createdAt: string;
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
}

export const KERALA_CITIES = [
  "All Kerala",
  "Kozhikode",
  "Kochi",
  "Thiruvananthapuram",
  "Thrissur",
  "Malappuram",
  "Kannur",
  "Kottayam",
  "Kollam",
];

export const CATEGORIES = [
  { slug: "used-electronics", name: "Used Electronics", group: "Classifieds", icon: "Smartphone" },
  { slug: "cars", name: "Cars", group: "Classifieds", icon: "Car" },
  { slug: "bikes", name: "Bikes & Scooters", group: "Classifieds", icon: "Bike" },
  { slug: "plots", name: "Plots & Land", group: "Classifieds", icon: "MapPin" },
  { slug: "home-nurse", name: "Home Nurse", group: "Local Services", icon: "HeartPulse" },
  { slug: "cook", name: "Cook & Catering", group: "Local Services", icon: "Utensils" },
  { slug: "driver", name: "Drivers", group: "Local Services", icon: "Navigation" },
  { slug: "plumber", name: "Plumbers", group: "Local Services", icon: "Wrench" },
  { slug: "tuition", name: "Tuition Teachers", group: "Local Services", icon: "GraduationCap" },
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: "lst-1",
    slug: "iphone-14-pro-128gb-kozhikode",
    title: "iPhone 14 Pro 128GB Deep Purple — Mint Condition",
    description:
      "Well-maintained iPhone 14 Pro with 92% battery health, original box, bill, and MagSafe cover. Face-to-face inspection available near Focus Mall, Kozhikode.",
    category: "used-electronics",
    categoryLabel: "Used Electronics",
    city: "Kozhikode",
    area: "Nadakkavu",
    price: 58500,
    priceLabel: "₹58,500",
    phone: "+91 98470 11223",
    status: "approved",
    isFeatured: true,
    sellerName: "Arjun Nair",
    sellerType: "Individual",
    createdAt: "2 hours ago",
  },
  {
    id: "lst-2",
    slug: "experienced-home-nurse-kochi",
    title: "Experienced Home Nurse (Post-Surgery & Elder Care)",
    description:
      "B.Sc. Nursing graduate with 6+ years of hospital and home-care experience. Available for day or 24-hour duty across Kochi, Kakkanad, and Edappally.",
    category: "home-nurse",
    categoryLabel: "Home Nurse",
    city: "Kochi",
    area: "Edappally",
    price: 900,
    priceLabel: "₹900 / shift",
    phone: "+91 94471 33445",
    status: "approved",
    isFeatured: true,
    sellerName: "Sreelakshmi K.",
    sellerType: "Service Provider",
    createdAt: "4 hours ago",
  },
  {
    id: "lst-3",
    slug: "maruti-swift-vxi-2021-thrissur",
    title: "2021 Maruti Suzuki Swift VXi — Single Owner",
    description:
      "Low mileage (28,400 km), KL-08 registration, full showroom service history, comprehensive insurance valid till August 2027.",
    category: "cars",
    categoryLabel: "Cars",
    city: "Thrissur",
    area: "Punkunnam",
    price: 595000,
    priceLabel: "₹5,95,000",
    phone: "+91 98950 55667",
    status: "approved",
    isFeatured: true,
    sellerName: "Malabar Motors Hub",
    sellerType: "Verified Shop",
    createdAt: "Yesterday",
  },
  {
    id: "lst-4",
    slug: "licensed-plumber-24x7-kozhikode",
    title: "24/7 Plumbing & Bathroom Fittings Specialist",
    description:
      "Leak detection, motor repair, tank cleaning, and complete house plumbing work. Transparent rates and fast arrival in Kozhikode city limits.",
    category: "plumber",
    categoryLabel: "Plumbers",
    city: "Kozhikode",
    area: "Mavoor Road",
    price: 350,
    priceLabel: "₹350 / visit",
    phone: "+91 97450 77889",
    status: "approved",
    isFeatured: false,
    sellerName: "Ramesh T.",
    sellerType: "Service Provider",
    createdAt: "Yesterday",
  },
  {
    id: "lst-5",
    slug: "10-cent-residential-plot-thiruvananthapuram",
    title: "10 Cent Residential Plot near Kazhakkoottam",
    description:
      "Clear title, tarred road frontage, 1.5 km from Technopark Phase 1. Immediate registration ready, ideal for villa construction.",
    category: "plots",
    categoryLabel: "Plots & Land",
    city: "Thiruvananthapuram",
    area: "Kazhakkoottam",
    price: 6200000,
    priceLabel: "₹62,00,000",
    phone: "+91 94460 99001",
    status: "approved",
    isFeatured: true,
    sellerName: "Capital Estates",
    sellerType: "Verified Shop",
    createdAt: "2 days ago",
  },
  {
    id: "lst-6",
    slug: "maths-science-tuition-teacher-malappuram",
    title: "CBSE / State Board Maths & Science Tuition",
    description:
      "Individual and small-batch coaching for Classes 8 to 12. Home visits and online sessions available in Perinthalmanna and Manjeri.",
    category: "tuition",
    categoryLabel: "Tuition Teachers",
    city: "Malappuram",
    area: "Perinthalmanna",
    price: 1500,
    priceLabel: "₹1,500 / month",
    phone: "+91 96560 22334",
    status: "pending",
    isFeatured: false,
    sellerName: "Ananya Menon",
    sellerType: "Service Provider",
    createdAt: "Just now",
  },
  {
    id: "lst-7",
    slug: "royal-enfield-classic-350-2022-kannur",
    title: "Royal Enfield Classic 350 (2022) Halcyon Green",
    description:
      "Single owner, 14,200 km driven, dual-channel ABS, touring seat included. Neat condition.",
    category: "bikes",
    categoryLabel: "Bikes & Scooters",
    city: "Kannur",
    area: "Thalassery",
    price: 168000,
    priceLabel: "₹1,68,000",
    phone: "+91 98460 44556",
    status: "pending",
    isFeatured: false,
    sellerName: "Faisal K.P.",
    sellerType: "Individual",
    createdAt: "35 mins ago",
  },
  {
    id: "lst-8",
    slug: "home-style-kerala-cook-kottayam",
    title: "Experienced Kerala Home Cook (Nadan & Sadya)",
    description:
      "Available for daily family cooking, weekend meals, and small home functions in Kottayam town.",
    category: "cook",
    categoryLabel: "Cook & Catering",
    city: "Kottayam",
    area: "Kanjikuzhy",
    price: 6000,
    priceLabel: "₹6,000 / month",
    phone: "+91 94950 66778",
    status: "approved",
    isFeatured: false,
    sellerName: "Meera Devi",
    sellerType: "Service Provider",
    createdAt: "3 days ago",
  },
];

export const MOCK_SHOP_ADS: ShopAd[] = [
  {
    id: "ad-1",
    shopName: "Malabar Digital Hub",
    city: "Kozhikode",
    tagline: "Certified Pre-Owned iPhones, MacBooks & Laptops with 6-Month Store Warranty",
    ctaLabel: "Visit Store",
    targetUrl: "/kozhikode/used-electronics",
    active: true,
    expiresAt: "2027-03-31",
  },
  {
    id: "ad-2",
    shopName: "Kochi QuickFix Home Care",
    city: "Kochi",
    tagline: "Background-Verified Plumbers, Electricians & AC Techs in 60 Minutes",
    ctaLabel: "Book Service",
    targetUrl: "/kochi/plumber",
    active: true,
    expiresAt: "2027-02-28",
  },
];
