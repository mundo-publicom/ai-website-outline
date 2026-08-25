import type { AddonId, BusinessGoalId } from "@/lib/types";

/**
 * Business categories the merchant can pick from. `keywords` lets us guess a
 * category from a free-text description so the merchant rarely has to think.
 */
export type BusinessCategory = {
  id: string;
  label: string;
  emoji: string;
  keywords: string[];
};

export const BUSINESS_CATEGORIES: BusinessCategory[] = [
  {
    id: "barber",
    label: "Barber Shop",
    emoji: "💈",
    keywords: ["barber", "fade", "haircut", "beard", "grooming", "shave"],
  },
  {
    id: "salon",
    label: "Salon & Beauty",
    emoji: "💅",
    keywords: ["salon", "nails", "hair", "beauty", "lashes", "spa", "makeup"],
  },
  {
    id: "restaurant",
    label: "Restaurant",
    emoji: "🍽️",
    keywords: ["restaurant", "kitchen", "dining", "food", "chef", "menu"],
  },
  {
    id: "cafe",
    label: "Café & Bakery",
    emoji: "☕",
    keywords: ["cafe", "coffee", "bakery", "pastry", "espresso", "bread"],
  },
  {
    id: "retail",
    label: "Retail Shop",
    emoji: "🛍️",
    keywords: ["shop", "store", "boutique", "retail", "clothing", "products"],
  },
  {
    id: "fitness",
    label: "Gym & Fitness",
    emoji: "🏋️",
    keywords: ["gym", "fitness", "trainer", "yoga", "pilates", "crossfit"],
  },
  {
    id: "trades",
    label: "Home & Trade Services",
    emoji: "🔧",
    keywords: [
      "plumber",
      "electrician",
      "roofing",
      "hvac",
      "cleaning",
      "landscap",
      "handyman",
      "repair",
      "contractor",
    ],
  },
  {
    id: "auto",
    label: "Auto Services",
    emoji: "🚗",
    keywords: ["auto", "mechanic", "car", "tire", "detailing", "body shop"],
  },
  {
    id: "health",
    label: "Health & Wellness",
    emoji: "🩺",
    keywords: [
      "clinic",
      "dentist",
      "therapy",
      "massage",
      "chiropract",
      "wellness",
      "medical",
    ],
  },
  {
    id: "professional",
    label: "Professional Services",
    emoji: "📊",
    keywords: [
      "consult",
      "account",
      "law",
      "legal",
      "insurance",
      "agency",
      "marketing",
      "real estate",
    ],
  },
  {
    id: "events",
    label: "Events & Photography",
    emoji: "📸",
    keywords: ["photo", "event", "wedding", "dj", "catering", "venue", "video"],
  },
  {
    id: "other",
    label: "Something else",
    emoji: "✨",
    keywords: [],
  },
];

/** Best-effort category guess from the merchant's own words. */
export function guessCategory(text: string): BusinessCategory | null {
  const haystack = text.toLowerCase();
  if (haystack.trim().length < 4) return null;

  let best: { category: BusinessCategory; hits: number } | null = null;
  for (const category of BUSINESS_CATEGORIES) {
    const hits = category.keywords.filter((k) => haystack.includes(k)).length;
    if (hits > 0 && (!best || hits > best.hits)) best = { category, hits };
  }
  return best?.category ?? null;
}

export function categoryLabel(id: string): string {
  return BUSINESS_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function categoryEmoji(id: string): string {
  return BUSINESS_CATEGORIES.find((c) => c.id === id)?.emoji ?? "✨";
}

export type GoalOption = {
  id: BusinessGoalId;
  label: string;
  hint: string;
  icon: string;
};

export const BUSINESS_GOALS: GoalOption[] = [
  {
    id: "more-customers",
    label: "Get more customers",
    hint: "Be found by people nearby",
    icon: "TrendingUp",
  },
  {
    id: "show-services",
    label: "Show my services",
    hint: "Explain what you offer",
    icon: "ListChecks",
  },
  {
    id: "show-prices",
    label: "Show my prices",
    hint: "Set expectations up front",
    icon: "Tag",
  },
  { id: "get-calls", label: "Get calls", hint: "One-tap phone calls", icon: "Phone" },
  {
    id: "get-messages",
    label: "Get messages",
    hint: "WhatsApp, SMS or email",
    icon: "MessageCircle",
  },
  {
    id: "accept-bookings",
    label: "Accept bookings",
    hint: "Let people reserve a time",
    icon: "CalendarCheck",
  },
  {
    id: "sell-products",
    label: "Sell products",
    hint: "Take orders online",
    icon: "ShoppingBag",
  },
  {
    id: "show-location",
    label: "Show my location",
    hint: "Map, hours and directions",
    icon: "MapPin",
  },
  {
    id: "build-trust",
    label: "Build trust online",
    hint: "Reviews, photos and proof",
    icon: "ShieldCheck",
  },
];

export type AddonOption = {
  id: AddonId;
  label: string;
  tagline: string;
  includes: string[];
  icon: string;
  recommended?: boolean;
};

export const ADDONS: AddonOption[] = [
  {
    id: "website",
    label: "Website",
    tagline: "Your professional site, built for you",
    includes: [
      "Mobile-first pages",
      "Your services and prices",
      "Photos and contact details",
    ],
    icon: "Globe",
    recommended: true,
  },
  {
    id: "backend",
    label: "Business tools",
    tagline: "The things that run behind the site",
    includes: [
      "Contact forms and leads",
      "Booking and calendar",
      "Customer list",
      "Payments",
      "Admin dashboard",
    ],
    icon: "LayoutDashboard",
  },
  {
    id: "marketing",
    label: "Marketing plan",
    tagline: "Help people actually find you",
    includes: [
      "Local SEO",
      "Google visibility",
      "Social media ideas",
      "Promotions",
      "Customer acquisition",
    ],
    icon: "Megaphone",
  },
];
