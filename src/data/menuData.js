const abachaImg = "/abacha.jpg";
const nkwobiImg = "/nkwobi.jpg";
const abachaFishImg = "/abacha-fish.jpg";

/* ------------------------------------------------------------------ */
/*  Brand + contact                                                    */
/* ------------------------------------------------------------------ */

const WHATSAPP_NUMBER = "2347070001117";

export const site = {
  name: "AbachainLagos",
  tagline: "Abacha akworaka gwo",
  description:
    "Real Eastern food, made fresh daily in Lagos. Abacha, nkwobi, fiofio, okpa and more, sealed, packed and delivered hot to your door.",
  phone: "0707 000 1117",
  whatsapp: WHATSAPP_NUMBER,
  hours: "Open daily · 9am – 5pm",
  location: "Lagos, Nigeria",
  socials: [
    {
      label: "Instagram",
      short: "IG",
      handle: "@abachainlagos",
      url: "https://instagram.com/abachainlagos",
    },
    {
      label: "Facebook",
      short: "FB",
      handle: "AbachainLagos",
      url: "https://facebook.com/abachainlagos",
    },
    {
      label: "X (Twitter)",
      short: "X",
      handle: "@abachainlagos",
      url: "https://x.com/abachainlagos",
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Categories                                                         */
/* ------------------------------------------------------------------ */

export const categories = [
  {
    slug: "abacha",
    name: "Abacha",
    short: "Abacha",
    emoji: "🍲",
    icon: "bowl",
    blurb:
      "Shredded cassava, ugba, pomo and fish dressed in fresh pepper and palm oil, the real deal, made same day.",
  },
  {
    slug: "nkwobi-isiewu",
    name: "Nkwobi & Isiewu",
    short: "Nkwobi",
    emoji: "🔥",
    icon: "flame",
    blurb:
      "Cowleg and goat head simmered in thick, spicy palm oil sauce. Served hot, never shy on pepper.",
  },
  {
    slug: "fiofio-ugba",
    name: "Fiofio & Ugba",
    short: "Fiofio",
    emoji: "🫘",
    icon: "leaf",
    blurb:
      "Pigeon peas, ugba and achicha, the traditional 042 combinations you grew up on.",
  },
  {
    slug: "okpa-ukwa",
    name: "Okpa & Ukwa",
    short: "Okpa",
    emoji: "🌽",
    icon: "seed",
    blurb:
      "Soft steamed Bambara nut pudding and tender breadfruit, wrapped fresh every morning.",
  },
  {
    slug: "ofeakwu-native-jollof",
    name: "Ofeakwu & Native Jollof",
    short: "Ofeakwu",
    emoji: "🍚",
    icon: "pot",
    blurb:
      "Rich palm nut soup by the litre and smoky native jollof rice, cooked the Eastern way.",
  },
  {
    slug: "event-menu",
    name: "Event Menu",
    short: "Events",
    emoji: "🎉",
    icon: "spark",
    blurb:
      "Per-person portions for parties, meetings and get-togethers. Customisable for any crowd.",
  },
  {
    slug: "extras",
    name: "Extras",
    short: "Extras",
    emoji: "➕",
    icon: "plus",
    blurb: "Top up your order: extra abacha, extra fish, extra love.",
  },
];

/* ------------------------------------------------------------------ */
/*  Menu items                                                         */
/* ------------------------------------------------------------------ */

const rawItems = [
  /* ---------------------------- Abacha ---------------------------- */
  {
    id: "ngwogwo-1",
    name: "Ngwogwo 1",
    category: "abacha",
    price: 5000,
    badge: "Solo",
    description:
      "Abacha, 1 fish, 1 pomo, ugba and vegetables. Comfortably feeds 1.",
    featured: false,
  },
  {
    id: "ngwogwo-2",
    name: "Ngwogwo 2",
    category: "abacha",
    price: 9000,
    badge: "Bestseller",
    description:
      "Abacha, ugba, 2 pomo, 2 pieces of fish and vegetables. Comfortably feeds 2.",
    image: abachaFishImg,
    featured: true,
  },
  {
    id: "ngwogwo-3",
    name: "Ngwogwo 3",
    category: "abacha",
    price: 20000,
    badge: "Feeds 5",
    description:
      "Abacha, ugba, 5 pieces of fish, 5 pomo and vegetables. Comfortably feeds 5.",
    image: abachaImg,
    featured: false,
  },
  {
    id: "erimeri-ngwogwo",
    name: "Erimeri Ngwogwo",
    category: "abacha",
    price: 55000,
    priceNote: "+",
    badge: "Catering",
    description:
      "Suitable for get-togethers, mini parties and large groups. Open for customisation.",
    featured: false,
  },

  /* ----------------------- Nkwobi & Isiewu ------------------------ */
  {
    id: "isiewu-soso",
    name: "Isiewu Soso",
    category: "nkwobi-isiewu",
    price: 13000,
    description:
      "Spicy goat head, well seasoned and finished in rich palm oil sauce. Served hot.",
  },
  {
    id: "isiewu-na-yam",
    name: "Isiewu na Ji",
    category: "nkwobi-isiewu",
    price: 14000,
    description: "Our classic isiewu served with soft boiled yam.",
  },
  {
    id: "isiewu-na-ugba",
    name: "Isiewu na Ugba",
    category: "nkwobi-isiewu",
    price: 13500,
    description:
      "Goat head in palm oil sauce with plenty of ugba and fresh onions.",
  },
  {
    id: "nkwobi-cowleg",
    name: "Nkwobi (Cowleg)",
    category: "nkwobi-isiewu",
    price: 13000,
    badge: "Popular",
    description:
      "Tender cowleg in thick, spicy palm oil sauce with onions and utazi leaves.",
    image: nkwobiImg,
    featured: true,
  },
  {
    id: "chicken-nkwobi",
    name: "Chicken Nkwobi",
    category: "nkwobi-isiewu",
    price: 11000,
    description:
      "Chicken cooked in the same rich nkwobi sauce for a lighter, meaty bite.",
  },
  {
    id: "turkey-nkwobi",
    name: "Turkey Nkwobi",
    category: "nkwobi-isiewu",
    price: 15000,
    description: "Generous pieces of turkey in spicy palm oil nkwobi sauce.",
  },
  {
    id: "nkwobi-na-ji",
    name: "Nkwobi na Ji",
    category: "nkwobi-isiewu",
    price: 14000,
    description: "Cowleg nkwobi served with soft boiled yam on the side.",
  },
  {
    id: "nkwobi-abacha-combo",
    name: "Nkwobi & Abacha Combo",
    category: "nkwobi-isiewu",
    price: 9000,
    badge: "Combo",
    description:
      "A portion of nkwobi and a portion of abacha, packed together. Best of both.",
    featured: false,
  },

  /* ------------------------- Fiofio & Ugba ------------------------ */
  {
    id: "fiofio-na-achicha",
    name: "Fiofio na Achicha / Ji",
    category: "fiofio-ugba",
    price: 10000,
    description:
      "A perfect 042 traditional combo with either yam or dried cocoyam, plus fish, pomo or dried fish.",
  },
  {
    id: "fiofio-na-abacha",
    name: "Fiofio na Abacha",
    category: "fiofio-ugba",
    price: 8500,
    badge: "Chef's pick",
    description:
      "Enugu special abacha combo with fiofio, comes with fried fish and pomo.",
    image: abachaImg,
    featured: true,
  },
  {
    id: "chicken-anuewu-ngwogwo",
    name: "Chicken / Anuewu Ngwogwo",
    category: "fiofio-ugba",
    price: 13000,
    description:
      "Chicken or goat meat in a yummy vegetable and ugba sauce, served with yam, potatoes or plantain.",
  },
  {
    id: "ugba-agworagwo",
    name: "Ugba Agworagwo",
    category: "fiofio-ugba",
    price: 8000,
    description:
      "Traditionally prepared ugba with diced pomo and/or okporoko and vegetables.",
  },
  {
    id: "ugba-oil-sauce-na-ji",
    name: "Ugba in Oil Sauce na Ji",
    category: "fiofio-ugba",
    price: 8000,
    description:
      "Ugba and plenty diced pomo in palm oil sauce, served with yam, plantain or potatoes.",
  },

  /* --------------------------- Okpa & Ukwa ------------------------ */
  {
    id: "okpa-akwukwo",
    name: "Okpa Akwukwo",
    category: "okpa-ukwa",
    price: 7000,
    description:
      "Bambara nut pudding steamed in banana leaves for that deep, traditional aroma.",
  },
  {
    id: "okpa-soso",
    name: "Okpa Soso",
    category: "okpa-ukwa",
    price: 5000,
    description: "Soft, hot okpa on its own — simple, filling and fresh daily.",
  },
  {
    id: "okpa-nke-akwa",
    name: "Okpa Nke Akwa",
    category: "okpa-ukwa",
    price: 9000,
    description:
      "Okpa enriched with egg and extra seasoning for a richer, heartier serving.",
  },
  {
    id: "okpa-special",
    name: "Okpa Special",
    category: "okpa-ukwa",
    price: 8000,
    badge: "Popular",
    description:
      "Our loaded okpa with extra flavour and toppings. A Lagos favourite.",
    featured: true,
  },
  {
    id: "ukwa",
    name: "Ukwa",
    category: "okpa-ukwa",
    price: 13000,
    description:
      "Tender breadfruit cooked down with palm oil and pepper, served warm.",
  },

  /* ------------------ Ofeakwu & Native Jollof --------------------- */
  {
    id: "native-jollof",
    name: "Native Jollof",
    category: "ofeakwu-native-jollof",
    price: 8000,
    description:
      "Smoky native jollof rice cooked with palm oil, crayfish and plenty of pepper.",
  },
  {
    id: "ofeakwu",
    name: "Ofeakwu (per litre)",
    category: "ofeakwu-native-jollof",
    price: 30000,
    priceNote: "+",
    description:
      "Rich palm nut soup by the litre. Perfect with rice, yam or swallow.",
  },

  /* --------------------------- Event menu ------------------------- */
  {
    id: "mmeju-abacha",
    name: "Mmeju Abacha",
    category: "event-menu",
    price: 4500,
    description:
      "A normal portion of abacha, ugba, pomo and fish. Priced per person.",
  },
  {
    id: "erimeri-abacha",
    name: "Erimeri Abacha",
    category: "event-menu",
    price: 6000,
    description:
      "Abacha, ugba, 2 pomo and 2 pieces of fish. Priced per person.",
  },
  {
    id: "abacha-na-nkwobi-combo",
    name: "Abacha na Nkwobi Combo",
    category: "event-menu",
    price: 6500,
    badge: "Crowd favourite",
    description:
      "A portion of abacha, nkwobi, ugba and fish. Priced per person.",
  },
  {
    id: "event-nkwobi-isiewu",
    name: "Nkwobi / Isiewu",
    category: "event-menu",
    price: 5000,
    description:
      "Cowleg nkwobi or a mix of cowleg and pomo. Priced per person.",
  },
  {
    id: "event-ugba-agworagwo",
    name: "Ugba Agworagwo",
    category: "event-menu",
    price: 5000,
    description:
      "Traditionally prepared ugba with plenty diced pomo and vegetables. Can be customised to include stockfish.",
  },

  /* ----------------------------- Extras --------------------------- */
  {
    id: "extra-abacha-ugba",
    name: "Extra Abacha / Ugba",
    category: "extras",
    price: 1500,
    description: "An extra portion of abacha or ugba added to any order.",
  },
  {
    id: "extra-fish-pomo",
    name: "Extra Fish / Pomo",
    category: "extras",
    price: 2000,
    description: "Add extra fish or pomo to any plate.",
  },
  {
    id: "extra-love",
    name: "Extra Love",
    category: "extras",
    price: 0,
    priceLabel: "On the house",
    description:
      "Comes free with every order. No charge, plenty flavour.",
  },
];

/* ------------------------------------------------------------------ */
/*  Derived data + helpers                                             */
/* ------------------------------------------------------------------ */

const categoryLookup = Object.fromEntries(
  categories.map((category) => [category.slug, category]),
);

export const menuItems = rawItems.map((item) => {
  const category = categoryLookup[item.category];

  return {
    ...item,
    categoryName: category ? category.name : "",
    categoryShort: category ? category.short : "",
    categoryEmoji: category ? category.emoji : "🍽️",
  };
});

export function getCategory(slug) {
  return categories.find((category) => category.slug === slug);
}

export function getItemsByCategory(slug) {
  return menuItems.filter((item) => item.category === slug);
}

export function getFeaturedItems() {
  return menuItems.filter((item) => item.featured);
}

export function countItems(slug) {
  return getItemsByCategory(slug).length;
}
 
export function formatPrice(value) {
  const amount = Number(value);

  return `₦${(Number.isFinite(amount) ? amount : 0).toLocaleString("en-NG")}`;
}

export function itemPrice(item) {
  return item.priceLabel ?? formatPrice(item.price);
}

export function whatsappLink(message = "Hi AbachainLagos, I want to order") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function orderLink(item) {
  const price = item.price > 0 ? ` (${itemPrice(item)})` : "";

  return whatsappLink(
    `Hi AbachainLagos, I want to order ${item.name}${price}.`,
  );
}
