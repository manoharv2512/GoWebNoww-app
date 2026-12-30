import type React from "react";

/* ==========================================================================
   Types
   ========================================================================== */

export type SectionId =
  | "sarees"
  | "suiting-shirting"
  | "mens-wear"
  | "ladies-wear"
  | "kids-wear"
  | "hosiery"
  | "ethnic-wear"
  | "winter-wear"
  | "raincoat"
  | "ladies-hand-bags";

export type GroupFilterId = "all" | "women" | "men" | "kids-family";
export type KidsSubGroup = "boys" | "girls";

export type FabricPattern =
  | "lehenga"
  | "velvet"
  | "silk"
  | "paithani"
  | "sherwani"
  | "bandhani"
  | "leheriya";

export type IconName =
  | "menu"
  | "x"
  | "arrow-right"
  | "arrow-left"
  | "arrow-up-right"
  | "phone"
  | "whatsapp"
  | "instagram"
  | "facebook"
  | "map-pin"
  | "clock"
  | "car"
  | "accessibility"
  | "star"
  | "search"
  | "catalog"
  | "calendar"
  | "scissors"
  | "gem"
  | "heart"
  | "check"
  | "eye"
  | "expand"
  | "mail"
  | "send"
  | "bolt"
  | "sparkles"
  | "user-plus";

export interface StoreHours {
  label: string;
  days: number[];
  open: string;
  close: string;
}

export interface CollectionSection {
  id: SectionId;
  number: string;
  label: string;
  group: Exclude<GroupFilterId, "all">;
  blurb: string;
  subtitle: string;
  badge?: string;
  hasSubGroups?: boolean;
  art: {
    pattern: FabricPattern;
    palette: [string, string, string];
  };
}

export interface Product {
  id: string;
  category: SectionId;
  subGroup?: KidsSubGroup;
  name: string;
  price: number;
  badge?: string;
  fabric: string;
  description: string;
  details: string[];
  colors: string[];
  art: {
    pattern: FabricPattern;
    palette: [string, string, string];
  };
  image: string | null;
  gallery: string[];
}

export interface ReviewItem {
  id: string;
  name: string;
  place: string;
  occasion: string;
  rating: number;
  text: string;
  sample?: boolean;
}

export interface WindowWithStorage extends Window {
  storage?: {
    set?: (key: string, value: string, shared?: boolean) => Promise<void>;
  };
}

/* ==========================================================================
   Store & Page Content
   ========================================================================== */

export const BASE_PATH = "/shree-ramayan-vastralaya";

export const STORE = {
  name: "Shree Ramayan Vastralaya",
  nameDevanagari: "श्री रामायण वस्त्रालय",
  city: "Nagpur",
  tagline: "Ethnic couture & everyday elegance for the whole family",
  whatsapp: "919975338167",
  phoneDisplay: "+91 99753 38167",
  phoneTel: "+919975338167",
  email: "hello@example.com",
  address: [
    "2nd gate, old gate",
    "Punapur Rd, near Bhavani Mata Mandir, Pardi",
    "Nagpur, Maharashtra — 440035",
  ],
  mapQuery: "Shree Ramayan Vastralaya Nagpur",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shree+Ramayan+Vastralaya+Nagpur",
  reviewsUrl:
    "https://www.google.com/search?q=Shree+Ramayan+Vastralaya+Nagpur+reviews",
  hours: [
    {
      label: "Monday – Saturday",
      days: [1, 2, 3, 4, 5, 6],
      open: "10:30",
      close: "21:30",
    },
    { label: "Sunday", days: [0], open: "10:30", close: "20:00" },
  ] as StoreHours[],
  hoursNote:
    "Extended hours during festive weeks — call or WhatsApp to confirm.",
  parking:
    "Two-wheeler and car parking near the store.",
  accessibility:
    "Step-free entrance with seating and trial rooms on the ground floor.",
  socials: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/ramayanvastralaya/",
  },
  heroVideo: "hero-video.mp4",
  heroPoster: "",
};

export const NAV_LINKS = [
  { id: "collections", label: "Collections" },
  { id: "story", label: "Our Story" },
  { id: "reviews", label: "Reviews" },
  { id: "visit", label: "Visit" },
];

export const HERO_PANELS: Array<{
  pattern: FabricPattern;
  palette: [string, string, string];
}> = [
  { pattern: "paithani", palette: ["#0F6B73", "#B5134E", "#D9A93F"] },
  { pattern: "silk", palette: ["#7A1226", "#D9A93F", "#F1D68B"] },
  { pattern: "lehenga", palette: ["#5A0F2E", "#B5134E", "#D9A93F"] },
  { pattern: "sherwani", palette: ["#16294A", "#D9A93F", "#F1D68B"] },
  { pattern: "bandhani", palette: ["#B5134E", "#F6B73C", "#FFF3D6"] },
  { pattern: "velvet", palette: ["#4B0F2D", "#8E1B4E", "#E3B65B"] },
  { pattern: "leheriya", palette: ["#E8731A", "#0F6B73", "#B5134E"] },
];

export const HERO_HEADLINE: Array<{ words: string[]; accent?: boolean }> = [
  { words: ["Dressed", "in", "Tradition,"] },
  { words: ["Draped", "in", "Luxury."], accent: true },
];

export const MARQUEE_ITEMS = [
  "Sarees",
  "Suiting & Shirting",
  "Men's Wear",
  "Ladies' Wear",
  "Kid's Wear",
  "Hosiery",
  "Ethnic Wear",
  "Winter Wear",
  "Raincoats",
  "Ladies Hand Bags",
];

export const GROUP_FILTERS: Array<{
  id: GroupFilterId;
  label: string;
  blurb: string;
}> = [
  {
    id: "all",
    label: "All Sections",
    blurb:
      "Explore all 10 curated departments under one roof — tap any section to view every variety inside.",
  },
  {
    id: "women",
    label: "Women",
    blurb:
      "Heritage sarees, everyday kurtis, festive dresses and statement handbags crafted for every occasion.",
  },
  {
    id: "men",
    label: "Men",
    blurb:
      "Raymond & Siyaram fabrics, crisp formals, casual staples and regal ethnic wear for every celebration.",
  },
  {
    id: "kids-family",
    label: "Kids & More",
    blurb:
      "Complete boy's and girl's wardrobes, hosiery essentials, warm winter wear and reliable rainwear.",
  },
];

/* ==========================================================================
   10 Store Sections
   ========================================================================== */

export const SECTIONS: CollectionSection[] = [
  {
    id: "sarees",
    number: "01",
    label: "Sarees",
    group: "women",
    blurb:
      "Printed, fancy, work, Kanjivaram, Mau-Banarasi, Kath Padar, silk and bridal designer lachas.",
    subtitle:
      "From crisp everyday cottons to heirloom Kanjivarams, Paithani Kath Padar and bridal designer lachas.",
    badge: "12 Varieties",
    art: { pattern: "paithani", palette: ["#0F6B73", "#B5134E", "#D9A93F"] },
  },
  {
    id: "suiting-shirting",
    number: "02",
    label: "Suiting - Shirting",
    group: "men",
    blurb:
      "Branded Raymond & Siyaram pant pieces, shirt fabrics, gift combos and kurta-payjama yardage.",
    subtitle:
      "Cut-to-length premium fabrics for tailored office wear, wedding gifting and custom ethnic stitching.",
    badge: "Branded Fabrics",
    art: { pattern: "sherwani", palette: ["#16294A", "#D9A93F", "#F1D68B"] },
  },
  {
    id: "mens-wear",
    number: "03",
    label: "Men's Wear",
    group: "men",
    blurb:
      "Formal shirts & pants, casual shirts, jeans, cotton trousers, polo T-shirts, lowers and more.",
    subtitle:
      "Sharp office formals, relaxed weekend essentials and everyday comfort fits for men.",
    art: { pattern: "silk", palette: ["#16294A", "#2C4C7E", "#D9A93F"] },
  },
  {
    id: "ladies-wear",
    number: "04",
    label: "Ladies' Wear",
    group: "women",
    blurb:
      "Kurtis, palazzo & Patiala sets, gharara dresses, gowns, co-ord sets, jeans, tops and one-pieces.",
    subtitle:
      "Everyday elegance and occasion silhouettes — ethnic sets, fusion co-ords and western essentials.",
    badge: "Most Popular",
    art: { pattern: "lehenga", palette: ["#7A1226", "#B5134E", "#D9A93F"] },
  },
  {
    id: "kids-wear",
    number: "05",
    label: "Kid's Wear",
    group: "kids-family",
    blurb:
      "Complete wardrobes for boys & girls — baba suits, 5-piece sets, frocks, ghararas, jeans and partywear.",
    subtitle:
      "Bright, comfortable clothing for boys and girls — from everyday cotton playwear to wedding celebrations.",
    badge: "Boy's & Girl's",
    hasSubGroups: true,
    art: { pattern: "bandhani", palette: ["#0F6B73", "#F6B73C", "#FFF3D6"] },
  },
  {
    id: "hosiery",
    number: "06",
    label: "Hosiery",
    group: "kids-family",
    blurb:
      "Men's, ladies' and kids' innerwear, blouse pieces, shawls, socks, lungis, dupattas and dhotis.",
    subtitle:
      "Trusted daily essentials, traditional drapes and family comfortwear under one roof.",
    art: { pattern: "leheriya", palette: ["#8A2A3C", "#C8A56A", "#F1D68B"] },
  },
  {
    id: "ethnic-wear",
    number: "07",
    label: "Ethnic Wear",
    group: "men",
    blurb:
      "Men's 5-piece sets, open Jodhpuris, kurta payjamas, jacket sets, Modi jackets and blazers.",
    subtitle:
      "Regal festive and groom-side silhouettes tailored for weddings, pujas and family functions.",
    badge: "Wedding Edit",
    art: { pattern: "sherwani", palette: ["#5A0F2E", "#D9A93F", "#F1D68B"] },
  },
  {
    id: "winter-wear",
    number: "08",
    label: "Winter Wear",
    group: "kids-family",
    blurb:
      "Warm woolen sweaters, jackets, caps, cozy hoodies and classic button-front cardigans.",
    subtitle:
      "Soft, dependable winter layers for crisp Nagpur mornings and family travel.",
    art: { pattern: "velvet", palette: ["#3A0B22", "#6B1230", "#E3B65B"] },
  },
  {
    id: "raincoat",
    number: "09",
    label: "Raincoat",
    group: "kids-family",
    blurb:
      "Long ladies raincoats, skirt-suit raincoats, men's pant-shirt sets and kids' monsoon wear.",
    subtitle:
      "Weather-ready waterproof protection for men, women and school-going kids all monsoon long.",
    art: { pattern: "silk", palette: ["#0E5A46", "#0F6B73", "#D9A93F"] },
  },
  {
    id: "ladies-hand-bags",
    number: "10",
    label: "Ladies Hand Bags",
    group: "women",
    blurb:
      "Fancy leather bags, ladies wallet pouches, embellished clutch bags and everyday fancy handbags.",
    subtitle:
      "Finishing touches for festive looks, wedding gifting and effortless daily carry.",
    badge: "Accessories",
    art: { pattern: "velvet", palette: ["#4B0F2D", "#8E1B4E", "#E3B65B"] },
  },
];

/* ==========================================================================
   Helper to construct clean Variety entries
   ========================================================================== */

function makeVariety(
  id: string,
  category: SectionId,
  name: string,
  price: number,
  fabric: string,
  description: string,
  details: string[],
  colors: string[],
  pattern: FabricPattern,
  palette: [string, string, string],
  opts?: { badge?: string; subGroup?: KidsSubGroup }
): Product {
  return {
    id,
    category,
    name,
    price,
    fabric,
    description,
    details,
    colors,
    art: { pattern, palette },
    image: null,
    gallery: [],
    ...(opts?.badge ? { badge: opts.badge } : {}),
    ...(opts?.subGroup ? { subGroup: opts.subGroup } : {}),
  };
}

/* ==========================================================================
   All Varieties Across the 10 Sections (94 items)
   ========================================================================== */

export const PRODUCTS: Product[] = [
  /* ------------------------------------------------------------------
     01. SAREES (12)
     ------------------------------------------------------------------ */
  makeVariety(
    "sa-01",
    "sarees",
    "Printed Saree",
    950,
    "Soft georgette & crepe · vibrant digital & floral prints",
    "Lightweight printed sarees made for effortless everyday elegance, office days and casual family visits.",
    [
      "Includes matching unstitched blouse piece",
      "Easy-drape, low-maintenance fabric",
      "Available in floral, geometric and abstract prints",
    ],
    ["#B5134E", "#0F6B73", "#E8731A"],
    "bandhani",
    ["#B5134E", "#F6B73C", "#FFF3D6"],
    { badge: "Daily Favourite" }
  ),
  makeVariety(
    "sa-02",
    "sarees",
    "Fancy Saree",
    2450,
    "Shimmer chiffon & organza · designer border finish",
    "Graceful fancy sarees with modern draping, subtle sparkle and contemporary borders for evening functions.",
    [
      "Statement lace, stone or cut-work borders",
      "Matching designer blouse piece included",
      "Ideal for receptions, parties and gifting",
    ],
    ["#5A0F2E", "#16294A", "#0F5B63"],
    "leheriya",
    ["#5A0F2E", "#B5134E", "#F1D68B"],
    { badge: "Trending" }
  ),
  makeVariety(
    "sa-03",
    "sarees",
    "Work Saree",
    3900,
    "Art silk & georgette · thread, stone & zari embroidery",
    "Richly embroidered work sarees adorned with resham, zari and sequin motifs along the pallu and border.",
    [
      "Heavy border and pallu hand-inspired work",
      "Sturdy lining-ready blouse piece included",
      "Popular pick for weddings and festive nights",
    ],
    ["#7A1226", "#0E5A46", "#16294A"],
    "lehenga",
    ["#7A1226", "#B5134E", "#D9A93F"],
    { badge: "Bestseller" }
  ),
  makeVariety(
    "sa-04",
    "sarees",
    "Kath Padar Saree",
    3400,
    "Traditional cotton-silk · contrast zari kath border",
    "Classic Maharashtrian Kath Padar sarees with crisp contrasting borders and timeless temple aesthetics.",
    [
      "Signature contrast kath-padar woven edge",
      "Comfortable drape for pujas and haldi-kunku",
      "Unstitched contrast blouse piece included",
    ],
    ["#0F6B73", "#8B1A2B", "#E8731A"],
    "paithani",
    ["#0F6B73", "#B5134E", "#D9A93F"],
    { badge: "Regional Classic" }
  ),
  makeVariety(
    "sa-05",
    "sarees",
    "Kanjivaram Saree",
    8500,
    "Rich Kanjivaram silk · woven zari temple border",
    "Lustrous Kanjivaram silk featuring contrast borders, ornate pallu weaves and heirloom-grade sheen.",
    [
      "Broad zari border with classic temple motifs",
      "Contrast blouse piece woven to match",
      "Treasured for weddings and bridal trousseau",
    ],
    ["#5A0F2E", "#0F6B73", "#8B1A2B"],
    "silk",
    ["#5A0F2E", "#0F6B73", "#D9A93F"],
    { badge: "Heritage Weave" }
  ),
  makeVariety(
    "sa-06",
    "sarees",
    "Mau - Banarasi",
    5800,
    "Mau & Banarasi silk blend · gold brocade buta",
    "Intricately woven Mau-Banarasi sarees with rich floral jaal and regal metallic zari work.",
    [
      "Dense woven buta and ornate pallu",
      "Balanced weight for comfortable all-day wear",
      "Matching brocade blouse piece included",
    ],
    ["#8B1A2B", "#1E4D3A", "#16294A"],
    "silk",
    ["#8B1A2B", "#D9A93F", "#F1D68B"]
  ),
  makeVariety(
    "sa-07",
    "sarees",
    "Cotton Sarees",
    1150,
    "Pure breathable cotton · neat woven border",
    "Cool, crisp cotton sarees perfect for Nagpur summers, daily wear, teachers and working professionals.",
    [
      "100% breathable skin-friendly cotton feel",
      "Softens gracefully with every gentle wash",
      "Available in pastel, bright and handloom shades",
    ],
    ["#C8A56A", "#0F6B73", "#8A2A3C"],
    "silk",
    ["#C8A56A", "#8A2A3C", "#F1D68B"]
  ),
  makeVariety(
    "sa-08",
    "sarees",
    "Laxmipati Saree",
    2200,
    "Brand-finished chiffon & georgette · signature prints",
    "Popular branded Laxmipati sarees celebrated for vibrant colourfast shades, delicate borders and graceful fall.",
    [
      "Original boxed Laxmipati collection range",
      "Signature zari-edged or scalloped borders",
      "Great for gifting and festive gatherings",
    ],
    ["#E8731A", "#B5134E", "#0F6B73"],
    "leheriya",
    ["#E8731A", "#0F6B73", "#B5134E"],
    { badge: "Branded Pick" }
  ),
  makeVariety(
    "sa-09",
    "sarees",
    "Silk Sarees",
    4600,
    "Soft & tussar silk blends · woven zari finish",
    "A curated selection of soft silk, raw silk and tussar silk sarees with rich colour depth and elegant lustre.",
    [
      "Multiple weaves from lightweight to heavy bridal",
      "Contrast and tonal zari border choices",
      "Includes matching unstitched blouse piece",
    ],
    ["#0E5A46", "#5A0F2E", "#16294A"],
    "silk",
    ["#0E5A46", "#D9A93F", "#F1D68B"]
  ),
  makeVariety(
    "sa-10",
    "sarees",
    "Patal Printed",
    1350,
    "Smooth patal drape · traditional printed motifs",
    "Traditional Patal printed sarees loved for their neat fall, nostalgic prints and timeless everyday charm.",
    [
      "Classic regional motifs and bright colour palettes",
      "Lightweight and comfortable for long hours",
      "Blouse piece included with every saree",
    ],
    ["#8A2A3C", "#0F6B73", "#B5134E"],
    "bandhani",
    ["#8A2A3C", "#F6B73C", "#FFF3D6"]
  ),
  makeVariety(
    "sa-11",
    "sarees",
    "Lugda Pavari",
    3600,
    "Traditional nauvari & lugda weave · festive border",
    "Authentic Lugda Pavari drapes crafted for cultural ceremonies, festivals and traditional Marathi weddings.",
    [
      "Rich traditional border and classic pallu",
      "Vibrant festive tones suited for pujas & dance",
      "Guidance on draping & matching accessories in store",
    ],
    ["#B5134E", "#0E5A46", "#D9A93F"],
    "paithani",
    ["#B5134E", "#0F6B73", "#D9A93F"],
    { badge: "Festive Classic" }
  ),
  makeVariety(
    "sa-12",
    "sarees",
    "Lacha (Bridal Designer)",
    14500,
    "Velvet, net & raw silk · bridal zari & zardozi",
    "Show-stopping bridal and designer lachas crafted with ornate embroidery, flared skirts and sculpted dupattas.",
    [
      "Complete bridal set with choli & heavy dupatta",
      "Rich zari, sequin, dabka and pearl embellishments",
      "Private bridal trial assistance available in store",
    ],
    ["#7A1226", "#4B0F2D", "#0F5B63"],
    "lehenga",
    ["#4B0F2D", "#B5134E", "#E3B65B"],
    { badge: "Bridal Pick" }
  ),

  /* ------------------------------------------------------------------
     02. SUITING - SHIRTING (5)
     ------------------------------------------------------------------ */
  makeVariety(
    "ss-01",
    "suiting-shirting",
    "Pant Piece (Raymond, Siyaram)",
    1150,
    "Raymond & Siyaram poly-viscose & TR suiting",
    "Premium unstitched trouser lengths from trusted Indian mills including Raymond and Siyaram for crisp tailoring.",
    [
      "Standard 1.20 m – 1.30 m trouser cut",
      "Wrinkle-resistant office & wedding suiting shades",
      "Available in charcoal, navy, beige, black & olive",
    ],
    ["#16294A", "#2C2E33", "#6E5A46"],
    "sherwani",
    ["#16294A", "#C8A56A", "#F1D68B"],
    { badge: "Raymond & Siyaram" }
  ),
  makeVariety(
    "ss-02",
    "suiting-shirting",
    "Shirt Piece (Plain & Printed)",
    750,
    "Fine cotton & cotton-rich shirting yardage",
    "Breathable unstitched shirt pieces in crisp solids, micro-prints and subtle festive textures.",
    [
      "Standard 2.25 m – 2.50 m full-sleeve shirt cut",
      "Smooth finish ideal for both formal & casual cuts",
      "Wide palette of white, pastel and deep tones",
    ],
    ["#E8E3D9", "#16294A", "#0F6B73"],
    "silk",
    ["#1E4D3A", "#C8A56A", "#F1D68B"]
  ),
  makeVariety(
    "ss-03",
    "suiting-shirting",
    "Shirt Piece + Pant Piece Combi",
    1650,
    "Coordinated mill-packed gift box set",
    "Thoughtfully matched shirt and trouser fabric combos — ready for wedding gifting, Diwali or corporate gifts.",
    [
      "Box-packed matching pant and shirt cuts",
      "Harmonized colour pairings selected by stylists",
      "Popular choice for weddings & festive gifting",
    ],
    ["#16294A", "#5A0F2E", "#4A4E57"],
    "sherwani",
    ["#0B1527", "#D9A93F", "#F1D68B"],
    { badge: "Gift Box" }
  ),
  makeVariety(
    "ss-04",
    "suiting-shirting",
    "Kurta Fabric",
    890,
    "Cotton silk, linen-blend & chikankari yardage",
    "Running kurta fabrics for custom-tailored festive kurtas, haldi outfits and summer ethnic wear.",
    [
      "Rich solids, self-textured jacquards & soft prints",
      "Breathable lining options available alongside",
      "Cut to your preferred length for men & boys",
    ],
    ["#F0C24A", "#F1E6CE", "#E8731A"],
    "bandhani",
    ["#F0C24A", "#8A2A3C", "#B8862D"]
  ),
  makeVariety(
    "ss-05",
    "suiting-shirting",
    "Payjama Fabric",
    550,
    "Soft poplin, terry-cotton & art silk blends",
    "Comfortable, durable payjama and churidar fabrics matched effortlessly to any festive or daily kurta.",
    [
      "Classic ivory, cream, white & dyed shades",
      "Soft, opaque finish tailored for all-day comfort",
      "Ideal pairing with our kurta fabric collection",
    ],
    ["#F1E6CE", "#D9C3A0", "#FFFFFF"],
    "sherwani",
    ["#D9C3A0", "#8E6B3A", "#F1D68B"]
  ),

  /* ------------------------------------------------------------------
     03. MEN'S WEAR (9)
     ------------------------------------------------------------------ */
  makeVariety(
    "mw-01",
    "mens-wear",
    "Formal Shirt (Plain, Check, Printed)",
    1199,
    "Cotton & easy-iron blended formals",
    "Sharp collared formal shirts in timeless plains, classic checks and refined office-ready prints.",
    [
      "Available in Plain, Check and Printed styles",
      "Regular & slim-fit cuts across S to XXL",
      "Crisp collar & cuff construction for long days",
    ],
    ["#16294A", "#F1E6CE", "#0F6B73"],
    "sherwani",
    ["#16294A", "#D9A93F", "#F1D68B"],
    { badge: "Bestseller" }
  ),
  makeVariety(
    "mw-02",
    "mens-wear",
    "Formal Pant",
    1499,
    "Stretchable poly-viscose suiting trousers",
    "Cleanly tailored formal trousers crafted in every preferred silhouette for work and formal events.",
    [
      "Styles: Ankle Length, Smart Fit, Full Length, Boot-cut",
      "Comfortable waistband with smooth drape",
      "Sizes available for men of all builds",
    ],
    ["#1D222B", "#16294A", "#6E5A46"],
    "silk",
    ["#1D222B", "#4A5568", "#D9A93F"]
  ),
  makeVariety(
    "mw-03",
    "mens-wear",
    "Casual Shirts (Plain, Check, Printed)",
    999,
    "Washed cotton, twill & breathable linen blends",
    "Versatile casual shirts built for weekend outings, travel and everyday relaxed smart style.",
    [
      "Available in Plain, Check and Printed patterns",
      "Full-sleeve and half-sleeve options in store",
      "Pairs easily with jeans, chinos or trousers",
    ],
    ["#0E5A46", "#8B1A2B", "#16294A"],
    "leheriya",
    ["#0E5A46", "#16294A", "#D9A93F"]
  ),
  makeVariety(
    "mw-04",
    "mens-wear",
    "Jeans",
    1599,
    "Stretch denim · durable enzyme-washed finish",
    "Everyday men's denim with comfortable stretch, clean stitching and dependable all-season durability.",
    [
      "Classic indigo, jet black, grey & light washes",
      "Slim, straight and comfort fits available",
      "Reinforced pockets and smooth zip hardware",
    ],
    ["#1A365D", "#1F2937", "#4A5568"],
    "sherwani",
    ["#1A365D", "#0F2942", "#C8A56A"]
  ),
  makeVariety(
    "mw-05",
    "mens-wear",
    "Cotton Trousers",
    1299,
    "Soft brushed cotton chinos with slight stretch",
    "Easy-wearing cotton trousers that bridge formal shirts and casual polos with effortless polish.",
    [
      "Breathable cotton ideal for warm weather",
      "Khaki, olive, navy, beige & charcoal shades",
      "Neat side pockets & smart tapered hem",
    ],
    ["#8E7355", "#0E5A46", "#16294A"],
    "silk",
    ["#6E5A46", "#C8A56A", "#F1D68B"]
  ),
  makeVariety(
    "mw-06",
    "mens-wear",
    "T-Shirts (Round Neck & Polo)",
    599,
    "Combed cotton jersey & pique knit",
    "Everyday men's T-shirts offered in relaxed round-neck silhouettes and smart collared polo fits.",
    [
      "Round Neck and Collar Polo Fit styles",
      "Soft breathable knit that holds shape after wash",
      "Solids, colour-block and subtle chest prints",
    ],
    ["#0F6B73", "#8B1A2B", "#16294A"],
    "bandhani",
    ["#0F6B73", "#16294A", "#F1D68B"],
    { badge: "Value Pick" }
  ),
  makeVariety(
    "mw-07",
    "mens-wear",
    "Lower",
    549,
    "Cotton-rich fleece & breathable NS track fabric",
    "Comfortable men's track lowers made for morning walks, gym sessions and relaxed home wear.",
    [
      "Elastic waistband with adjustable drawstring",
      "Deep side pockets (zip option available)",
      "Lightweight everyday movement fit",
    ],
    ["#2D3748", "#16294A", "#111827"],
    "velvet",
    ["#2D3748", "#1A202C", "#D9A93F"]
  ),
  makeVariety(
    "mw-08",
    "mens-wear",
    "Capri",
    499,
    "Soft knit cotton & lightweight stretch blend",
    "Breezy below-the-knee capris designed for warm Nagpur afternoons and casual errands.",
    [
      "Relaxed summer-friendly length & fit",
      "Secure elastic waist and utility side pockets",
      "Easy-care machine-washable fabric",
    ],
    ["#374151", "#0F5B63", "#5C4033"],
    "silk",
    ["#374151", "#0F6B73", "#C8A56A"]
  ),
  makeVariety(
    "mw-09",
    "mens-wear",
    "Bermuda",
    449,
    "Breathable cotton hosiery & twill",
    "Easy-going Bermuda shorts in classic solid and subtle printed finishes for home and holiday comfort.",
    [
      "Above-knee relaxed comfort fit",
      "Soft cotton fabric suited for peak summers",
      "Available across sizes M to XXL",
    ],
    ["#4A5568", "#8E7355", "#16294A"],
    "leheriya",
    ["#4A5568", "#C8A56A", "#FFF3D6"]
  ),

  /* ------------------------------------------------------------------
     04. LADIES' WEAR (16)
     ------------------------------------------------------------------ */
  makeVariety(
    "lw-01",
    "ladies-wear",
    "Jeans",
    1399,
    "Soft stretch denim · high & mid-rise fits",
    "Comfort-focused women's denim crafted to pair effortlessly with tops, tees and everyday kurtis.",
    [
      "Slim, straight, mom and wide-leg silhouettes",
      "Smooth stretch that moves comfortably all day",
      "Classic blue, black, grey & ice-wash shades",
    ],
    ["#1A365D", "#1F2937", "#64748B"],
    "sherwani",
    ["#1E3A5F", "#0F2942", "#D9A93F"]
  ),
  makeVariety(
    "lw-02",
    "ladies-wear",
    "Top",
    599,
    "Rayon, georgette & breathable cotton",
    "Trendy everyday and semi-formal tops featuring flattering necklines, delicate prints and soft drape.",
    [
      "Casual, office-wear and party styles available",
      "Pairs easily with jeans, trousers and palazzos",
      "Fresh seasonal prints stocked regularly",
    ],
    ["#B5134E", "#0F6B73", "#F3D9D2"],
    "bandhani",
    ["#B5134E", "#E3A9AE", "#FFF3D6"]
  ),
  makeVariety(
    "lw-03",
    "ladies-wear",
    "T-Shirts",
    449,
    "Combed cotton jersey · relaxed & regular fit",
    "Soft, breathable women's T-shirts in cheerful colours, classic stripes and neat graphic prints.",
    [
      "Everyday comfort for college, travel & home",
      "Fade-resistant soft cotton knit",
      "Sizes S to XXL in store",
    ],
    ["#E8731A", "#0F6B73", "#4B0F2D"],
    "leheriya",
    ["#E8731A", "#B5134E", "#FFF3D6"]
  ),
  makeVariety(
    "lw-04",
    "ladies-wear",
    "Kurti Pant Set",
    1299,
    "Cotton & rayon · printed & embroidered trims",
    "Smart ready-to-wear kurti and pant co-ordinates ideal for workdays, festivals and family visits.",
    [
      "2-piece coordinated kurti and tapered pant",
      "Subtle yoke embroidery, gota or mirror details",
      "Comfortable breathable everyday fabric",
    ],
    ["#0F6B73", "#7A1226", "#E8731A"],
    "silk",
    ["#0F6B73", "#D9A93F", "#F1D68B"],
    { badge: "Bestseller" }
  ),
  makeVariety(
    "lw-05",
    "ladies-wear",
    "Palazzo Dress",
    1599,
    "Flowy rayon & georgette · matching wide-leg palazzo",
    "Breezy palazzo dress sets combining flattering kurtis with wide, graceful flared bottoms.",
    [
      "Includes matching wide-leg palazzo pants",
      "Lightweight drape suited for long festive hours",
      "Available with optional matching dupatta sets",
    ],
    ["#5A0F2E", "#0E5A46", "#B5134E"],
    "lehenga",
    ["#5A0F2E", "#B5134E", "#E3B65B"]
  ),
  makeVariety(
    "lw-06",
    "ladies-wear",
    "Patiala Dress",
    1699,
    "Soft cotton & silk blend · pleated salwar & dupatta",
    "Vibrant Punjabi-style Patiala suits with generous pleats, short fitted kameez and bright dupatta.",
    [
      "Classic 3-piece set: kameez, pleated salwar & dupatta",
      "Lively colour combinations for festive joy",
      "Easy comfort fit for dance and celebrations",
    ],
    ["#B5134E", "#F0C24A", "#0F6B73"],
    "bandhani",
    ["#B5134E", "#F6B73C", "#FFF3D6"]
  ),
  makeVariety(
    "lw-07",
    "ladies-wear",
    "Long One Piece",
    1499,
    "Georgette, crepe & cotton · maxi length",
    "Elegant ankle-length one-piece dresses designed for effortless flow at brunches, travel and parties.",
    [
      "Flattering A-line, tiered and belted silhouettes",
      "Soft inner lining for neat drape",
      "Floral, ethnic-fusion and solid palettes",
    ],
    ["#4B0F2D", "#0F6B73", "#C8A56A"],
    "velvet",
    ["#4B0F2D", "#8E1B4E", "#F1D68B"]
  ),
  makeVariety(
    "lw-08",
    "ladies-wear",
    "Short One Piece",
    1199,
    "Cotton blend, crepe & soft georgette",
    "Chic knee-length one-piece dresses with fresh cuts and vibrant seasonal colourways.",
    [
      "Daywear, casual outing and evening party cuts",
      "Easy-breezy breathable construction",
      "Sizes available across XS to XL",
    ],
    ["#E3A9AE", "#16294A", "#B5134E"],
    "leheriya",
    ["#F0D3CB", "#E3A9AE", "#C9973A"]
  ),
  makeVariety(
    "lw-09",
    "ladies-wear",
    "Girl's 3 Piece",
    2299,
    "Festive silk blend & georgette · full 3-piece set",
    "Complete coordinated 3-piece ethnic sets featuring kurti, bottoms and embroidered dupatta.",
    [
      "3-piece ensemble ready for weddings & festivals",
      "Intricate border lace and delicate yoke work",
      "Thoughtfully matched colour contrast dupattas",
    ],
    ["#7A1226", "#0F6B73", "#5A0F2E"],
    "paithani",
    ["#7A1226", "#0F6B73", "#D9A93F"],
    { badge: "Festive Pick" }
  ),
  makeVariety(
    "lw-10",
    "ladies-wear",
    "Garara Dress",
    2999,
    "Georgette & chinon · flared embroidered garara",
    "Statement garara suits with flared pleated legs, sparkling kurtis and scalloped dupattas.",
    [
      "3-piece set: short kurti, garara & dupatta",
      "Popular choice for sangeet, mehendi & Eid",
      "Rich zari, mirror or sequin detailing",
    ],
    ["#0E5A46", "#B5134E", "#4B0F2D"],
    "lehenga",
    ["#0E5A46", "#D9A93F", "#F1D68B"],
    { badge: "Trending" }
  ),
  makeVariety(
    "lw-11",
    "ladies-wear",
    "Skirt Choli (Lehenga)",
    3850,
    "Art silk, brocade & net · festive flared skirt",
    "Graceful skirt-choli sets that capture the joy of lehenga styling for weddings, Navratri and receptions.",
    [
      "Flared ethnic skirt with matching choli & dupatta",
      "Comfort-first lightweight lining",
      "Available in festive brights and soft pastels",
    ],
    ["#B5134E", "#0F5B63", "#E8731A"],
    "lehenga",
    ["#0F5B63", "#B5134E", "#E3B65B"]
  ),
  makeVariety(
    "lw-12",
    "ladies-wear",
    "Single Kurti",
    699,
    "Pure cotton & rayon · daily printed & embroidered",
    "Versatile single kurtis designed to mix and match with leggings, jeans, palazzos or pants.",
    [
      "Straight, A-line and side-slit silhouettes",
      "Comfort-driven prints and minimal threadwork",
      "Great value for everyday college & office wear",
    ],
    ["#0F6B73", "#8A2A3C", "#F0C24A"],
    "silk",
    ["#8A2A3C", "#F0C24A", "#FFF3D6"]
  ),
  makeVariety(
    "lw-13",
    "ladies-wear",
    "Umbrella Kurti",
    1150,
    "Flowy rayon & cotton · generous circular flare",
    "Flattering umbrella-cut kurtis with sweeping flare and graceful movement for festivals and day events.",
    [
      "Wide circular flare that drapes beautifully",
      "Delicate neckline detailing and sleeve trims",
      "Can be styled solo or with churidar & dupatta",
    ],
    ["#8B1A2B", "#0E5A46", "#16294A"],
    "bandhani",
    ["#8B1A2B", "#D9A93F", "#F1D68B"]
  ),
  makeVariety(
    "lw-14",
    "ladies-wear",
    "Umbrella Kurti Pant Set",
    1899,
    "Rayon, muslin & chanderi blend · flared set",
    "A complete flared umbrella kurti paired with sleek matching pants for balanced, modern ethnic grace.",
    [
      "2-piece coordinated umbrella kurti & pant",
      "Ideal for family functions and festive lunches",
      "Vibrant seasonal prints & classic zari edges",
    ],
    ["#5A0F2E", "#0F6B73", "#B5134E"],
    "lehenga",
    ["#5A0F2E", "#0F6B73", "#E3B65B"]
  ),
  makeVariety(
    "lw-15",
    "ladies-wear",
    "Co-ord Set",
    1499,
    "Linen-cotton & textured muslin · matching 2-piece",
    "Effortlessly styled matching top-and-bottom co-ord sets for travel, festive gatherings and chic daywear.",
    [
      "Contemporary matched 2-piece silhouette",
      "Lightweight, breathable and crease-friendly",
      "Solid jewel tones & subtle artisanal prints",
    ],
    ["#C8A56A", "#0F6B73", "#7A1226"],
    "velvet",
    ["#C8A56A", "#8A2A3C", "#F1D68B"],
    { badge: "New Arrival" }
  ),
  makeVariety(
    "lw-16",
    "ladies-wear",
    "Gown",
    3499,
    "Georgette, velvet & net · evening embroidery",
    "Sweeping ethnic and reception gowns crafted with flattering bodices, rich borders and graceful volume.",
    [
      "Full-length flared party and reception styles",
      "Intricate sequin, pearl or resham highlights",
      "Ready to style with statement earrings & clutch",
    ],
    ["#4B0F2D", "#16294A", "#0E5A46"],
    "velvet",
    ["#4B0F2D", "#8E1B4E", "#E3B65B"],
    { badge: "Party Wear" }
  ),

  /* ------------------------------------------------------------------
     05. KID'S WEAR — BOY'S (9)
     ------------------------------------------------------------------ */
  makeVariety(
    "kb-01",
    "kids-wear",
    "Boy's Jeans (Straight, Cargo, Boot Cut)",
    799,
    "Soft stretch denim · kid-safe comfort waist",
    "Play-ready boys' jeans in popular silhouettes built to handle everyday energy and keep kids comfortable.",
    [
      "Fits: Straight Fit, Cargo and Boot Cut",
      "Adjustable elastic interior waistband",
      "Available across toddler to teen age groups",
    ],
    ["#1A365D", "#374151", "#64748B"],
    "sherwani",
    ["#1A365D", "#0F2942", "#D9A93F"],
    { subGroup: "boys" }
  ),
  makeVariety(
    "kb-02",
    "kids-wear",
    "Boy's Casual Shirts (Plain, Check, Printed)",
    599,
    "Soft breathable cotton · kid-friendly buttons",
    "Smart everyday shirts for boys in crisp plains, classic checks and fun seasonal prints.",
    [
      "Available in Plain, Check and Printed styles",
      "Soft skin-friendly cotton for all-day comfort",
      "Easy pairing with jeans, capris or trousers",
    ],
    ["#0F6B73", "#8B1A2B", "#16294A"],
    "leheriya",
    ["#0F6B73", "#16294A", "#F1D68B"],
    { subGroup: "boys" }
  ),
  makeVariety(
    "kb-03",
    "kids-wear",
    "Baba Suit (H/S & F/S)",
    699,
    "Cotton hosiery & soft woven 2-piece set",
    "Adorable matched top-and-bottom baba suits for little boys in both half-sleeve and full-sleeve styles.",
    [
      "Available in H/S (Half Sleeve) and F/S (Full Sleeve)",
      "Gentle elastic waist and soft non-scratch seams",
      "Ideal for daily wear, birthdays & gifting",
    ],
    ["#E8731A", "#0F6B73", "#F0C24A"],
    "bandhani",
    ["#0F6B73", "#F6B73C", "#FFF3D6"],
    { subGroup: "boys", badge: "Bestseller" }
  ),
  makeVariety(
    "kb-04",
    "kids-wear",
    "Baba Suit Jacket + Jodhpuri",
    1699,
    "Raw silk blend & textured jacket suiting",
    "Miniature festive jacket and Jodhpuri baba suits that make little boys look regal at weddings and pujas.",
    [
      "Includes inner kurta/shirt, bottom & structured jacket",
      "Soft breathable lining suited for kids",
      "Rich wedding hues with subtle gold buttons",
    ],
    ["#16294A", "#5A0F2E", "#0E5A46"],
    "sherwani",
    ["#16294A", "#D9A93F", "#F1D68B"],
    { subGroup: "boys", badge: "Wedding Pick" }
  ),
  makeVariety(
    "kb-05",
    "kids-wear",
    "Boy's 5 Piece Suit",
    2299,
    "Tailored suiting blend · full occasion ensemble",
    "Complete smart 5-piece party suit for boys — crisp, dapper and ready for weddings, birthdays and stage events.",
    [
      "5-piece set: blazer, waistcoat, shirt, trouser & tie/bow",
      "Comfortable tailored fit for active little gentlemen",
      "Classic navy, black, maroon & beige shades",
    ],
    ["#16294A", "#3A0B22", "#1F2937"],
    "sherwani",
    ["#0B1527", "#D9A93F", "#F1D68B"],
    { subGroup: "boys", badge: "Party Ready" }
  ),
  makeVariety(
    "kb-06",
    "kids-wear",
    "Boy's T-Shirt",
    349,
    "100% soft combed cotton knit",
    "Bright, cheerful and wash-friendly T-shirts designed for school holidays, sports and everyday play.",
    [
      "Breathable cotton ideal for warm weather",
      "Colourful stripes, solids and playful prints",
      "Soft neckband for hassle-free dressing",
    ],
    ["#0F6B73", "#E8731A", "#B5134E"],
    "leheriya",
    ["#E8731A", "#0F6B73", "#FFF3D6"],
    { subGroup: "boys" }
  ),
  makeVariety(
    "kb-07",
    "kids-wear",
    "Boy's Lower",
    399,
    "Soft stretch cotton & sporty knit",
    "Comfortable full-length lowers for boys suited for outdoor play, evenings and cozy lounging.",
    [
      "Gentle elastic waist with soft drawcord",
      "Durable knee-friendly stitching",
      "Multiple everyday dark & heather shades",
    ],
    ["#2D3748", "#16294A", "#0E5A46"],
    "velvet",
    ["#2D3748", "#1A202C", "#D9A93F"],
    { subGroup: "boys" }
  ),
  makeVariety(
    "kb-08",
    "kids-wear",
    "Boy's Capri",
    349,
    "Lightweight breathable cotton blend",
    "Cool, easy-moving capris built for sunny afternoons, park visits and relaxed summer wear.",
    [
      "Below-knee length with handy pockets",
      "Soft stretch fabric made for non-stop play",
      "Pairs easily with any casual boy's T-shirt",
    ],
    ["#374151", "#0F5B63", "#8E7355"],
    "silk",
    ["#0F5B63", "#C8A56A", "#F1D68B"],
    { subGroup: "boys" }
  ),
  makeVariety(
    "kb-09",
    "kids-wear",
    "Boy's Bermuda",
    299,
    "Soft cotton hosiery & twill weave",
    "Easy, airy Bermuda shorts crafted for comfort at home, on vacations and during warm school breaks.",
    [
      "Kid-friendly elastic waistband",
      "Easy-wash fade-resistant colours",
      "Available for toddlers through young teens",
    ],
    ["#4A5568", "#16294A", "#E8731A"],
    "bandhani",
    ["#4A5568", "#E8731A", "#FFF3D6"],
    { subGroup: "boys" }
  ),

  /* ------------------------------------------------------------------
     05. KID'S WEAR — GIRL'S (14)
     ------------------------------------------------------------------ */
  makeVariety(
    "kg-01",
    "kids-wear",
    "Girl's Garara Dress",
    1699,
    "Georgette & silk blend · soft cotton lining",
    "Joyful festive garara sets for girls with twirl-worthy flared legs and gentle sparkle.",
    [
      "Complete 3-piece set with dupatta",
      "Soft breathable lining against delicate skin",
      "Loved for weddings, Eid & festive parties",
    ],
    ["#B5134E", "#0E5A46", "#E8731A"],
    "lehenga",
    ["#B5134E", "#F6B73C", "#FFF3D6"],
    { subGroup: "girls", badge: "Festive Pick" }
  ),
  makeVariety(
    "kg-02",
    "kids-wear",
    "Girl's Palazzo Dress",
    1199,
    "Rayon & printed muslin · wide-leg comfort",
    "Stylish palazzo outfits for girls combining easy-wearing kurtis with breezy flared bottoms.",
    [
      "Relaxed 2-piece coordinated ensemble",
      "Light and airy for long family functions",
      "Charming prints and delicate gota trims",
    ],
    ["#0F6B73", "#7A1226", "#F0C24A"],
    "silk",
    ["#0F6B73", "#D9A93F", "#F1D68B"],
    { subGroup: "girls" }
  ),
  makeVariety(
    "kg-03",
    "kids-wear",
    "Girl's Long One Piece",
    999,
    "Soft georgette & cotton blend · maxi cut",
    "Graceful full-length one-piece dresses designed for birthday dinners and family celebrations.",
    [
      "Soft inner lining & smooth back zipper",
      "Flared twirl-friendly maxi skirt",
      "Available in pastel & jewel festive shades",
    ],
    ["#5A0F2E", "#E3A9AE", "#16294A"],
    "velvet",
    ["#5A0F2E", "#B5134E", "#E3B65B"],
    { subGroup: "girls" }
  ),
  makeVariety(
    "kg-04",
    "kids-wear",
    "Girl's Short One Piece",
    799,
    "Cotton blend & crepe · easy daywear dress",
    "Cute, breezy knee-length one-piece dresses crafted for comfort, outings and casual parties.",
    [
      "Playful floral, polka & pastel styles",
      "Soft breathable fabric for all-day ease",
      "Easy button or zip back fastening",
    ],
    ["#F0D3CB", "#0F6B73", "#B5134E"],
    "leheriya",
    ["#F0D3CB", "#E3A9AE", "#C9973A"],
    { subGroup: "girls" }
  ),
  makeVariety(
    "kg-05",
    "kids-wear",
    "Short Frock",
    699,
    "Layered net & cotton lining · ribbon waist",
    "Delightful short party frocks with airy flare, sweet bow accents and gentle cotton backing.",
    [
      "Soft cotton lining prevents itchiness",
      "Back tie-belt for an adjustable neat fit",
      "Sweet option for birthdays and gifting",
    ],
    ["#E3A9AE", "#B5134E", "#0F6B73"],
    "bandhani",
    ["#E3A9AE", "#B5134E", "#FFF3D6"],
    { subGroup: "girls", badge: "Bestseller" }
  ),
  makeVariety(
    "kg-06",
    "kids-wear",
    "Long Frock",
    1299,
    "Floor-length satin, net & embroidered bodice",
    "Dreamy princess-style long frocks with graceful floor-length flare for weddings and big birthdays.",
    [
      "Rich embroidered yoke with full net flare",
      "Soft inner lining for comfortable dancing",
      "Sizes spanning toddlers to pre-teens",
    ],
    ["#4B0F2D", "#16294A", "#F0D3CB"],
    "velvet",
    ["#4B0F2D", "#8E1B4E", "#F1D68B"],
    { subGroup: "girls", badge: "Party Ready" }
  ),
  makeVariety(
    "kg-07",
    "kids-wear",
    "Cotton Frock",
    499,
    "100% breathable soft printed cotton",
    "Cool, cheerful cotton frocks made for everyday comfort, Nagpur summers and carefree play.",
    [
      "Gentle skin-friendly pure cotton weave",
      "Colourful block & floral prints",
      "Easy machine wash and quick dry",
    ],
    ["#F0C24A", "#0F6B73", "#E8731A"],
    "leheriya",
    ["#F0C24A", "#0F6B73", "#FFF3D6"],
    { subGroup: "girls" }
  ),
  makeVariety(
    "kg-08",
    "kids-wear",
    "Girl's Afghani Dress",
    1399,
    "Soft rayon & festive print · ankle-gathered salwar",
    "Trend-forward Afghani suits for girls pairing short printed kurtis with comfy cuffed salwars.",
    [
      "Smart ankle-cuffed Afghani bottom silhouette",
      "Lightweight ethnic style perfect for festivals",
      "Bright, photo-ready colour combinations",
    ],
    ["#8B1A2B", "#0E5A46", "#E8731A"],
    "paithani",
    ["#8B1A2B", "#0E5A46", "#D9A93F"],
    { subGroup: "girls", badge: "Trending" }
  ),
  makeVariety(
    "kg-09",
    "kids-wear",
    "Girl's Patiala Dress",
    1299,
    "Cotton-silk blend · bright pleated salwar",
    "Classic Patiala sets scaled for young girls with playful pleats and soft coordinated dupattas.",
    [
      "3-piece kurti, pleated Patiala & dupatta",
      "Comfortable elastic waist for easy wear",
      "Cheerful traditional shades for family pujas",
    ],
    ["#B5134E", "#F6B73C", "#0F6B73"],
    "bandhani",
    ["#B5134E", "#F6B73C", "#FFF3D6"],
    { subGroup: "girls" }
  ),
  makeVariety(
    "kg-10",
    "kids-wear",
    "Girl's Lacha",
    2199,
    "Silk brocade & net · zari border finish",
    "Festive miniature lachas designed to let young girls twirl with joy at family weddings and Navratri.",
    [
      "Flared skirt, stitched choli & lightweight dupatta",
      "Tassel and gota detailing along borders",
      "Comfort-first soft inner lining",
    ],
    ["#7A1226", "#0F5B63", "#E8731A"],
    "lehenga",
    ["#7A1226", "#B5134E", "#D9A93F"],
    { subGroup: "girls", badge: "Wedding Pick" }
  ),
  makeVariety(
    "kg-11",
    "kids-wear",
    "Girl's Capri Dress",
    699,
    "Soft cotton hosiery · top & capri 2-piece",
    "Playful coordinated top-and-capri sets crafted for warm weather outings and active everyday wear.",
    [
      "Matching breezy top and stretch capri",
      "Gentle elastic waist for fuss-free dressing",
      "Easy-care wash-resistant prints",
    ],
    ["#0F6B73", "#E3A9AE", "#F0C24A"],
    "silk",
    ["#0F6B73", "#E3A9AE", "#FFF3D6"],
    { subGroup: "girls" }
  ),
  makeVariety(
    "kg-12",
    "kids-wear",
    "Girl's Hot Pant Dress",
    649,
    "Soft denim/cotton shorts & coordinated top",
    "Cute modern summer sets pairing airy tops with comfortable shorts for holidays and weekend play.",
    [
      "2-piece coordinated summer-ready outfit",
      "Soft breathable fabrics gentle on skin",
      "Trendy colours and sweet bow/ruffle trims",
    ],
    ["#B5134E", "#1A365D", "#F0C24A"],
    "leheriya",
    ["#B5134E", "#1A365D", "#FFF3D6"],
    { subGroup: "girls" }
  ),
  makeVariety(
    "kg-13",
    "kids-wear",
    "Girl's Midi Dress",
    899,
    "Rayon, crepe & soft cotton · calf-length flare",
    "Polished mid-length dresses striking the right balance between sweet everyday style and party charm.",
    [
      "Comfortable calf-length flared silhouette",
      "Ideal for birthdays, family dinners & photos",
      "Wide range of age-group sizes in store",
    ],
    ["#C8A56A", "#0F6B73", "#7A1226"],
    "paithani",
    ["#C8A56A", "#8A2A3C", "#F1D68B"],
    { subGroup: "girls" }
  ),
  makeVariety(
    "kg-14",
    "kids-wear",
    "Girl's 3 Piece Dress",
    1499,
    "Chanderi/rayon blend · coordinated 3-piece set",
    "Complete ethnic 3-piece sets tailored for young girls — polished, joyful and ready for every festival.",
    [
      "Includes top/kurti, bottom & matching dupatta",
      "Neat border trims & soft cotton backing",
      "Thoughtful gifting choice for festivals",
    ],
    ["#5A0F2E", "#0E5A46", "#B5134E"],
    "lehenga",
    ["#5A0F2E", "#0E5A46", "#D9A93F"],
    { subGroup: "girls" }
  ),

  /* ------------------------------------------------------------------
     06. HOSIERY (9)
     ------------------------------------------------------------------ */
  makeVariety(
    "ho-01",
    "hosiery",
    "Men's Undergarment",
    299,
    "100% combed cotton · soft elastic waistband",
    "Everyday essential vests, briefs and trunks from trusted hosiery brands engineered for all-day breathability.",
    [
      "Vests (baniyan), briefs & comfort trunks",
      "Skin-friendly soft cotton & durable seams",
      "Full range of sizes stocked year-round",
    ],
    ["#FFFFFF", "#1F2937", "#16294A"],
    "sherwani",
    ["#374151", "#1F2937", "#C8A56A"]
  ),
  makeVariety(
    "ho-02",
    "hosiery",
    "Ladies Undergarment",
    349,
    "Soft breathable cotton & stretch blends",
    "Dependable everyday ladies' innerwear, camisoles and slips focused on gentle support and comfort.",
    [
      "Wide size range across classic & seamless styles",
      "Breathable cotton suitable for Indian summers",
      "Discreet, helpful assistance available in store",
    ],
    ["#F3D9D2", "#FFFFFF", "#1F2937"],
    "velvet",
    ["#8A2A3C", "#E3A9AE", "#F1D68B"]
  ),
  makeVariety(
    "ho-03",
    "hosiery",
    "Kid's Undergarment",
    199,
    "Gentle pure cotton · tag-free comfort",
    "Soft, breathable innerwear sets for boys and girls designed for fuss-free daily school and play comfort.",
    [
      "Hypoallergenic soft cotton knit",
      "Gentle non-pinch elastic bands",
      "Multi-pack value options available in store",
    ],
    ["#0F6B73", "#F0D3CB", "#FFFFFF"],
    "bandhani",
    ["#0F6B73", "#C8A56A", "#FFF3D6"]
  ),
  makeVariety(
    "ho-04",
    "hosiery",
    "Blouse Piece",
    250,
    "2x2 rubia cotton, silk-blend & brocade cuts",
    "Unstitched blouse pieces in hundreds of exact shades to seamlessly match every saree in your wardrobe.",
    [
      "Classic cotton rubia, banglori silk & brocade",
      "Bring your saree for exact shade matching",
      "Standard 80 cm – 1 m generous cuts",
    ],
    ["#7A1226", "#0F6B73", "#D9A93F"],
    "silk",
    ["#7A1226", "#D9A93F", "#F1D68B"],
    { badge: "100+ Shades" }
  ),
  makeVariety(
    "ho-05",
    "hosiery",
    "Shawl",
    899,
    "Soft woolen, pashmina-feel & embroidered weaves",
    "Warm, graceful shawls for men and women — ideal for winter evenings, religious ceremonies and gifting.",
    [
      "Woven border, plain & subtle embroidered options",
      "Soft drape with lasting cozy warmth",
      "Classic gifting choice for elders & guests",
    ],
    ["#5A0F2E", "#6E5A46", "#16294A"],
    "paithani",
    ["#5A0F2E", "#C8A56A", "#F1D68B"]
  ),
  makeVariety(
    "ho-06",
    "hosiery",
    "Socks",
    129,
    "Combed cotton-rich stretch knit",
    "Comfortable everyday ankle, crew and school socks with cushioned heels and stay-up elastic cuffs.",
    [
      "Formal, casual, sports & school uniform socks",
      "Breathable odour-resistant cotton knit",
      "Single pairs and value packs stocked",
    ],
    ["#1F2937", "#16294A", "#FFFFFF"],
    "leheriya",
    ["#374151", "#16294A", "#C8A56A"]
  ),
  makeVariety(
    "ho-07",
    "hosiery",
    "Lungi",
    399,
    "Pure soft cotton · classic checks & solid borders",
    "Cool, airy cotton lungis built for relaxed home comfort and traditional everyday wear.",
    [
      "Breathable 100% cotton weave",
      "Traditional checkered & solid border options",
      "Standard generous length for easy tie fit",
    ],
    ["#0E5A46", "#16294A", "#8B1A2B"],
    "silk",
    ["#0E5A46", "#C8A56A", "#F1D68B"]
  ),
  makeVariety(
    "ho-08",
    "hosiery",
    "Dupatta",
    499,
    "Chiffon, cotton, banarasi & bandhani drapes",
    "Vibrant dupattas to elevate plain kurtis, match festive suits or add a touch of traditional colour.",
    [
      "Banarasi zari, phulkari, bandhani & plain styles",
      "Lace, tassel and gota-edged finishes",
      "Wide colour spectrum for easy matching",
    ],
    ["#B5134E", "#0F6B73", "#E8731A"],
    "bandhani",
    ["#B5134E", "#F6B73C", "#FFF3D6"]
  ),
  makeVariety(
    "ho-09",
    "hosiery",
    "Dhoti",
    599,
    "Pure cotton & silk-border ceremonial weaves",
    "Traditional crisp white and cream dhotis finished with zari or coloured borders for pujas and weddings.",
    [
      "Soft breathable cotton for festive comfort",
      "Classic gold zari & temple-border options",
      "Suitable for weddings, rituals & daily puja",
    ],
    ["#F1E6CE", "#FFFFFF", "#D9A93F"],
    "sherwani",
    ["#F1E6CE", "#C9973A", "#B8862D"]
  ),

  /* ------------------------------------------------------------------
     07. ETHNIC WEAR (7)
     ------------------------------------------------------------------ */
  makeVariety(
    "ew-01",
    "ethnic-wear",
    "Men's 5 Piece Set",
    6999,
    "Raw silk blend & jacquard · complete royal set",
    "A commanding 5-piece ethnic ensemble designed for groomsmen, festive hosts and grand family weddings.",
    [
      "Complete coordinated 5-piece festive outfit",
      "Regal zari buttons & rich woven sheen",
      "Trial & alteration assistance in store",
    ],
    ["#5A0F2E", "#16294A", "#F1E6CE"],
    "sherwani",
    ["#5A0F2E", "#D9A93F", "#F1D68B"],
    { badge: "Royal Edit" }
  ),
  makeVariety(
    "ew-02",
    "ethnic-wear",
    "Men's Open Jodhpuri",
    4999,
    "Structured suiting & silk blend · royal piping",
    "A sleek open-front Jodhpuri jacket silhouette offering modern sharpness with classic heritage tailoring.",
    [
      "Sharp mandarin collar & tailored shoulder line",
      "Antique-gold buttons & fine contrast piping",
      "Pairs effortlessly with churidar or slim trousers",
    ],
    ["#16294A", "#0B1527", "#3A0B22"],
    "sherwani",
    ["#16294A", "#D9A93F", "#F1D68B"],
    { badge: "Bestseller" }
  ),
  makeVariety(
    "ew-03",
    "ethnic-wear",
    "Kurta Payjama",
    1699,
    "Cotton silk & art silk · tonal placket work",
    "Timeless kurta-payjama sets made for Diwali, Ganeshotsav, engagements and joyful family pujas.",
    [
      "2-piece set: embroidered kurta & soft payjama",
      "Breathable lining suited for long celebrations",
      "Available in festive brights & classic pastels",
    ],
    ["#F0C24A", "#F1E6CE", "#0F6B73"],
    "silk",
    ["#F0C24A", "#8A2A3C", "#F1D68B"]
  ),
  makeVariety(
    "ew-04",
    "ethnic-wear",
    "Kurta Payjama + Jacket",
    2999,
    "Silk blend kurta with woven brocade jacket",
    "Elevate any festive look instantly with a coordinated kurta-payjama layered beneath a richly woven Nehru jacket.",
    [
      "3-piece ensemble: kurta, payjama & Nehru jacket",
      "Contrast textured or floral brocade jacket",
      "Versatile — style the jacket separately too",
    ],
    ["#0E5A46", "#16294A", "#7A1226"],
    "sherwani",
    ["#0E5A46", "#D9A93F", "#F1D68B"],
    { badge: "Festive Favourite" }
  ),
  makeVariety(
    "ew-05",
    "ethnic-wear",
    "Single Kurta (Yellow, White, Orange)",
    899,
    "Pure cotton & textured silk-cotton",
    "Essential festive single kurtas in auspicious shades of yellow, white and orange for haldi, puja and rituals.",
    [
      "Stocked in Yellow, White and Orange shades",
      "Comfortable straight cut with neat placket",
      "Ideal for Haldi ceremonies & festive mornings",
    ],
    ["#F0C24A", "#FFFFFF", "#E8731A"],
    "bandhani",
    ["#E8731A", "#F6B73C", "#FFF3D6"],
    { badge: "Haldi & Puja" }
  ),
  makeVariety(
    "ew-06",
    "ethnic-wear",
    "Single Modi Jacket",
    1499,
    "Jute, linen-blend & woven jacquard",
    "Classic sleeveless Modi (Nehru) jackets that add instant structure and polish over any kurta or shirt.",
    [
      "Clean mandarin collar & welt pocket square slot",
      "Available in festive solids & woven textures",
      "Easy layering for weddings & semi-formal events",
    ],
    ["#16294A", "#8B1A2B", "#C8A56A"],
    "sherwani",
    ["#8B1A2B", "#D9A93F", "#F1D68B"]
  ),
  makeVariety(
    "ew-07",
    "ethnic-wear",
    "Single Blazer",
    3499,
    "Structured suiting blend · smooth satin lining",
    "Tailored single blazers that pair sharply over shirts or tees for receptions, parties and office presentations.",
    [
      "Crisp lapel construction & internal chest pockets",
      "Classic navy, black, wine & textured grey tones",
      "Modern slim and comfortable regular fits",
    ],
    ["#0B1527", "#3A0B22", "#374151"],
    "velvet",
    ["#16294A", "#2C4C7E", "#D9A93F"]
  ),

  /* ------------------------------------------------------------------
     08. WINTER WEAR (5)
     ------------------------------------------------------------------ */
  makeVariety(
    "ww-01",
    "winter-wear",
    "Woolen Sweater",
    1199,
    "Soft acrylic-wool knit · ribbed collar & cuffs",
    "Dependable, cozy woolen sweaters keeping the whole family warm through crisp Nagpur winter mornings.",
    [
      "Round-neck, V-neck & full-sleeve designs",
      "Soft itch-free yarn that holds shape cleanly",
      "Options for men, women & kids in store",
    ],
    ["#5A0F2E", "#16294A", "#6E5A46"],
    "velvet",
    ["#5A0F2E", "#8E1B4E", "#E3B65B"],
    { badge: "Winter Essential" }
  ),
  makeVariety(
    "ww-02",
    "winter-wear",
    "Jackets",
    1899,
    "Quilted windbreaker & insulated fleece-lined shells",
    "Smart, lightweight winter jackets designed for warmth without bulk during early commutes and family trips.",
    [
      "Wind-resistant outer layer with zip pockets",
      "Warm brushed interior for extra comfort",
      "Classic solid hues across full family sizing",
    ],
    ["#1D222B", "#0E5A46", "#16294A"],
    "sherwani",
    ["#1D222B", "#374151", "#D9A93F"]
  ),
  makeVariety(
    "ww-03",
    "winter-wear",
    "Caps",
    249,
    "Rib-knit wool & soft fleece lining",
    "Snug, stretchable winter caps and beanies that lock in warmth comfortably for adults and children.",
    [
      "Warm ear-coverage rib-knit fit",
      "Gentle stretch for comfortable all-day wear",
      "Solid neutrals & cheerful bright options",
    ],
    ["#3A0B22", "#374151", "#0F6B73"],
    "bandhani",
    ["#3A0B22", "#C8A56A", "#FFF3D6"]
  ),
  makeVariety(
    "ww-04",
    "winter-wear",
    "Hoodie",
    1399,
    "Thick brushed cotton fleece · kangaroo pocket",
    "Cozy pullover and zip-up hoodies crafted from plush fleece for effortless laid-back winter warmth.",
    [
      "Warm double-lined hood with drawstring",
      "Front kangaroo pocket & ribbed cuffs",
      "Popular everyday layer for youth & adults",
    ],
    ["#16294A", "#4B0F2D", "#4A5568"],
    "velvet",
    ["#16294A", "#0B1527", "#E3B65B"],
    { badge: "Trending" }
  ),
  makeVariety(
    "ww-05",
    "winter-wear",
    "Cardigan",
    1299,
    "Soft knitted wool blend · button-front design",
    "Classic open-front and buttoned cardigans offering easy warmth that layers neatly over sarees and kurtis.",
    [
      "Front button closure with handy pockets",
      "Subtle self-knit & embroidered trims",
      "Graceful warm layering for everyday wear",
    ],
    ["#7A1226", "#C8A56A", "#3A0B22"],
    "silk",
    ["#7A1226", "#C8A56A", "#F1D68B"]
  ),

  /* ------------------------------------------------------------------
     09. RAINCOAT (4)
     ------------------------------------------------------------------ */
  makeVariety(
    "rc-01",
    "raincoat",
    "Long Ladies Raincoat",
    999,
    "Waterproof PVC/polyester · sealed seams",
    "Full-length women's raincoats providing reliable head-to-calf monsoon protection over sarees and kurtis.",
    [
      "Generous long cut suitable over ethnic wear",
      "Attached hood & front zip with storm flap",
      "Includes compact carry pouch for handbags",
    ],
    ["#0F6B73", "#5A0F2E", "#16294A"],
    "silk",
    ["#0F6B73", "#0A4A50", "#D9A93F"],
    { badge: "Monsoon Pick" }
  ),
  makeVariety(
    "rc-02",
    "raincoat",
    "Skirt Suit Raincoat",
    1149,
    "Double-coated waterproof nylon · breathable cut",
    "Practical two-piece skirt-suit raincoats offering easy two-wheeler mobility while keeping outfits completely dry.",
    [
      "Comfortable jacket + wrap/flared skirt suit",
      "Reflective safety piping for evening rides",
      "Quick-dry wipe-clean waterproof material",
    ],
    ["#4B0F2D", "#0E5A46", "#1F2937"],
    "leheriya",
    ["#0E5A46", "#0F6B73", "#F1D68B"]
  ),
  makeVariety(
    "rc-03",
    "raincoat",
    "Men's Pant Shirt / Jacket Raincoat",
    1099,
    "Heavy-duty waterproof polyester · double flap",
    "Durable two-piece rain suits for men engineered for daily commutes, riding and heavy monsoon showers.",
    [
      "Waterproof hooded jacket + matching rain pant",
      "Reinforced seams & snap-button storm guard",
      "Folds neatly into its matching storage bag",
    ],
    ["#16294A", "#1F2937", "#0E5A46"],
    "sherwani",
    ["#16294A", "#0F5B63", "#D9A93F"]
  ),
  makeVariety(
    "rc-04",
    "raincoat",
    "Boy's & Girl's Raincoat",
    599,
    "Lightweight waterproof vinyl/polyester · kid-safe",
    "Cheerful, easy-to-wear kids' raincoats designed with extra room at the back to keep school bags dry too.",
    [
      "Bright visible colours & fun kid-friendly styles",
      "Easy snap buttons & snug hood visor",
      "Sizes spanning nursery to middle school",
    ],
    ["#E8731A", "#B5134E", "#0F6B73"],
    "bandhani",
    ["#E8731A", "#0F6B73", "#FFF3D6"]
  ),

  /* ------------------------------------------------------------------
     10. LADIES HAND BAGS (4)
     ------------------------------------------------------------------ */
  makeVariety(
    "hb-01",
    "ladies-hand-bags",
    "Fancy Leather Bags",
    1499,
    "Textured faux/premium leather · polished gold hardware",
    "Structured everyday and work handbags featuring rich leather-grain texture, clean compartments and refined straps.",
    [
      "Spacious main zip compartment + inner pockets",
      "Sturdy double handles & detachable sling strap",
      "Available in tan, wine, black & beige tones",
    ],
    ["#4B0F2D", "#6E473B", "#1F2937"],
    "velvet",
    ["#6E473B", "#3A0B22", "#E3B65B"],
    { badge: "Bestseller" }
  ),
  makeVariety(
    "hb-02",
    "ladies-hand-bags",
    "Ladies Wallet Pouch",
    499,
    "Smooth PU leather & embroidered trims",
    "Slim, thoughtfully organized wallet pouches that hold cash, cards and phone effortlessly on the go.",
    [
      "Multiple card slots, coin zip & note sections",
      "Wristlet strap option for convenient carry",
      "Great compact pick for festive gifting",
    ],
    ["#B5134E", "#8A2A3C", "#C8A56A"],
    "silk",
    ["#8A2A3C", "#C8A56A", "#F1D68B"]
  ),
  makeVariety(
    "hb-03",
    "ladies-hand-bags",
    "Clutch Bag",
    899,
    "Velvet, zari brocade & pearl/stone embellished",
    "Statement party and bridal clutches crafted to complement sarees, lehengas and reception gowns.",
    [
      "Ornate clasp closure & optional delicate chain",
      "Fits phone, cards, lipstick & keys neatly",
      "Rich metallic gold, maroon, silver & rose shades",
    ],
    ["#7A1226", "#D9A93F", "#0F5B63"],
    "lehenga",
    ["#7A1226", "#D9A93F", "#F1D68B"],
    { badge: "Bridal & Party" }
  ),
  makeVariety(
    "hb-04",
    "ladies-hand-bags",
    "Fancy Hand Bags",
    1199,
    "Designer structured totes & festive embroidered bags",
    "Versatile fancy handbags blending contemporary elegance with ample room for shopping, travel and celebrations.",
    [
      "Top-zip closure with neat organizer pockets",
      "Tote, shoulder & satchel silhouettes in store",
      "Balanced lightweight everyday build",
    ],
    ["#5A0F2E", "#0F6B73", "#C8A56A"],
    "paithani",
    ["#5A0F2E", "#B5134E", "#D9A93F"]
  ),
];

/* ==========================================================================
   Story, Reviews & Footer Data
   ========================================================================== */

export const STORY = {
  eyebrow: "Our Story",
  title: ["Heritage, woven", "thread by thread."],
  intro:
    "Every celebration in a family — a wedding, a naming ceremony, Diwali, a first Navratri — begins with the right outfit. That is the thought behind every shelf at Shree Ramayan Vastralaya.",
  paragraphs: [
    "Our racks carry the weaves India is known for — Paithani from Maharashtra, Kanjeevaram from Tamil Nadu, Banarasi from Varanasi — alongside sherwanis, lehengas and everyday family wear, all under one roof in Nagpur.",
    "We believe buying clothes should feel like being looked after: unhurried trials, honest advice on colour and fit, and an eye for the small details that make an outfit yours.",
  ],
  quote: {
    text: "A good garment is remembered long after the celebration ends.",
    by: "The Ramayan Vastralaya way",
  },
  pillars: [
    {
      icon: "gem" as IconName,
      title: "Hand-picked weaves",
      text: "Silks and brocades chosen for feel, finish and the way they drape.",
    },
    {
      icon: "scissors" as IconName,
      title: "Fit & finishing",
      text: "Trials, alterations and styling advice so every piece sits just right.",
    },
    {
      icon: "heart" as IconName,
      title: "Whole-family dressing",
      text: "Men’s, ladies’, kids’ and ethnic wear — the whole family in one visit.",
    },
  ],
};

export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    name: "Priya D.",
    place: "Nagpur",
    occasion: "Bridal shopping",
    rating: 5,
    text: "We walked in for one lehenga and walked out with outfits for the whole family. Nobody rushed us, and the zari work in person is nothing like photos.",
    sample: true,
  },
  {
    id: "r2",
    name: "Rohit M.",
    place: "Nagpur",
    occasion: "Groom's sherwani",
    rating: 5,
    text: "Found my sherwani in a single visit. The team understood exactly the royal-but-not-heavy look I wanted.",
    sample: true,
  },
  {
    id: "r3",
    name: "Sunita K.",
    place: "Nagpur",
    occasion: "Silk sarees",
    rating: 5,
    text: "The Paithani collection is a joy to browse. They explained every weave patiently — I felt like I was learning, not being sold to.",
    sample: true,
  },
  {
    id: "r4",
    name: "Anjali & Family",
    place: "Nagpur",
    occasion: "Festive shopping",
    rating: 5,
    text: "Diwali shopping for six people, done in one evening. Kids’ wear, kurtas, sarees — everything under one roof.",
    sample: true,
  },
  {
    id: "r5",
    name: "Vikram S.",
    place: "Nagpur",
    occasion: "Anniversary gifting",
    rating: 5,
    text: "Picked a saree as an anniversary gift for my parents. The guidance on colours and the gift packing made it effortless.",
    sample: true,
  },
];

export const FOOTER_LINKS = [
  { href: "#collections", label: "Collections" },
  { href: "#story", label: "Our Story" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit the Store" },
];

export const VISIT_SLOTS = ["Morning", "Afternoon", "Evening"] as const;
export const VISIT_INTERESTS = [
  ...SECTIONS.map((s) => ({ id: s.id as string, label: s.label })),
  { id: "general", label: "Not sure yet" },
];

export const REVIEW_DURATION_MS = 6500;
export const REVIEW_AVATAR_GRADIENTS = [
  "from-rani to-maroon",
  "from-peacock to-[#0a4a50]",
  "from-zari to-[#b98a2a]",
  "from-[#7a1226] to-ink",
  "from-[#e8731a] to-rani",
];

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* ==========================================================================
   Utility Functions
   ========================================================================== */

export const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const formatINR = (amount: number) => inrFormatter.format(amount);

export const getWhatsAppUrl = (message = "") =>
  `https://wa.me/${STORE.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

const escapeVCardValue = (value: string) =>
  value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");

export function downloadStoreContactVCard() {
  const street = STORE.address.filter(Boolean).join(", ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:;${escapeVCardValue(STORE.name)};;;`,
    `FN:${escapeVCardValue(STORE.name)}`,
    `ORG:${escapeVCardValue(STORE.name)}`,
    STORE.phoneTel ? `TEL;TYPE=CELL,VOICE:${STORE.phoneTel}` : "",
    STORE.email ? `EMAIL;TYPE=WORK,INTERNET:${STORE.email}` : "",
    street
      ? `ADR;TYPE=WORK:;;${escapeVCardValue(street)};${escapeVCardValue(
          STORE.city
        )};Maharashtra;;India`
      : "",
    typeof window !== "undefined" ? `URL:${window.location.href}` : "",
    STORE.tagline ? `NOTE:${escapeVCardValue(STORE.tagline)}` : "",
    "END:VCARD",
  ].filter(Boolean);

  const vCard = lines.join("\r\n");
  const blob = new Blob([vCard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "shree-ramayan-vastralaya.vcf";
  document.body.appendChild(a);
  a.click();
  a.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const getSectionById = (sectionId: string | undefined) =>
  SECTIONS.find((s) => s.id === sectionId);

export const getSectionLabel = (sectionId: SectionId) =>
  SECTIONS.find((s) => s.id === sectionId)?.label ?? "";

export const getSectionProducts = (sectionId: SectionId) =>
  PRODUCTS.filter((p) => p.category === sectionId);

export const getProductInquiryText = (product: Product) => {
  const sectionLabel = getSectionLabel(product.category);
  return `Namaste! I'd like to inquire about "${product.name}" (${sectionLabel}, ${formatINR(
    product.price
  )}) from ${STORE.name}. Is it available to view in store?`;
};

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

export const formatTime12h = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

export function getStoreOpenStatus(
  hours: StoreHours[] = STORE.hours,
  now = new Date()
) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);

  const getPart = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "";
  const day = WEEKDAY_MAP[getPart("weekday")] ?? 0;
  const mins = Number(getPart("hour")) * 60 + Number(getPart("minute"));
  const today = hours.find((h) => h.days.includes(day));

  if (!today) return { open: false, label: "Closed today", day };
  if (mins >= toMinutes(today.open) && mins < toMinutes(today.close)) {
    return {
      open: true,
      label: `Open now · closes ${formatTime12h(today.close)}`,
      day,
    };
  }
  if (mins < toMinutes(today.open)) {
    return {
      open: false,
      label: `Opens today at ${formatTime12h(today.open)}`,
      day,
    };
  }
  return { open: false, label: "Closed for today", day };
}

const pad2 = (n: number) => String(n).padStart(2, "0");

export const getTodayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
};

export const formatDateShort = (iso: string) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
};

export const normalizeIndianPhone = (raw: string) => {
  const digits = raw.replace(/\D/g, "");
  const normalized =
    digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(normalized) ? normalized : null;
};

export async function saveLead(
  payload: Record<string, unknown>
): Promise<boolean> {
  const record = { ...payload, ts: Date.now() };
  try {
    const win = window as WindowWithStorage;
    if (
      typeof window !== "undefined" &&
      typeof win.storage?.set === "function"
    ) {
      await win.storage.set(
        `lead:${record.ts}:${Math.random().toString(36).slice(2, 7)}`,
        JSON.stringify(record),
        false
      );
      return true;
    }
  } catch {
    // Fallback to localStorage
  }
  try {
    const key = "srv_leads";
    const existing = JSON.parse(window.localStorage.getItem(key) || "[]");
    existing.push(record);
    window.localStorage.setItem(key, JSON.stringify(existing));
    return true;
  } catch {
    return false;
  }
}

export type { React };
