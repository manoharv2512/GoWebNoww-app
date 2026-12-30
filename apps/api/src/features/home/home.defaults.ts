import type {
  FaqItemDto,
  HomeStatDto,
  PricingPlanDto,
  StoryItemDto,
} from "@gowebnow/shared";

export const DEFAULT_HOME_STATS: HomeStatDto[] = [
  { value: "100+", label: "Dukaanein Judi" },
  { value: "48hrs", label: "Mein setup ready" },
  { value: "4.9★", label: "Average Rating" },
  { value: "5K+", label: "Reviews Generated" },
];

export const DEFAULT_PRICING_PLANS: PricingPlanDto[] = [
  {
    name: "Silver",
    tagline: "Online pehchaan banayein",
    monthly: 7320,
    annual: 3660,
    features: [
      "Digital presence mini-website",
      "1 dynamic QR code",
      "Auto Google review requests",
      "Basic lead capture",
    ],
  },
  {
    name: "Gold",
    tagline: "Pehchaan bhi, payment bhi",
    monthly: 12000,
    annual: 5999,
    featured: true,
    features: [
      "Everything in Silver",
      "Premium NFC business card",
      "WhatsApp business automation",
      "Smart lead capture & CRM",
      "UPI tap-to-pay via NFC card",
    ],
  },
  {
    name: "Platinum",
    tagline: "Poora shop OS",
    monthly: 19999,
    annual: 9999,
    features: [
      "Everything in Gold",
      "Smart NFC standee & tap display",
      "Digital khata (udhar ledger)",
      "Social media marketing",
      "Priority support",
    ],
  },
];

export const DEFAULT_FAQS: FaqItemDto[] = [
  {
    question: "Kya smartphone chahiye?",
    answer:
      "Setup aur dashboard ke liye ek chahiye. Customer sirf apna phone tap ya QR scan karega — unhe kuch download karne ki zaroorat nahi.",
  },
  {
    question: "Agar meri dukaan mein GST nahi hai toh?",
    answer:
      "Koi baat nahi — mini-website, NFC card, QR codes aur WhatsApp automation sab bina GST ke kaam karte hain. UPI setup RBI/NPCI ke standard process se hota hai, hamari team aapko guide karegi.",
  },
  {
    question: "NFC card kis phone mein chalega?",
    answer:
      "Zyadatar NFC-enabled Android phones aur iPhone (XS aur usse naye) mein chalta hai — bina app ke, tap karte hi browser khud khul jaata hai.",
  },
  {
    question: "Setup mein kitna time lagta hai?",
    answer:
      "Mini-website aur QR codes usi din live ho sakte hain. NFC card aur standee 3-5 business days mein deliver ho jaate hain.",
  },
  {
    question: "Kya mera customer data safe hai?",
    answer:
      "Bilkul — aapke leads aur khata records sirf aapke dashboard mein dikhte hain, kabhi share ya sell nahi kiye jaate.",
  },
  {
    question: "Kya Hindi ya regional language mein mil sakta hai?",
    answer:
      "Aapki mini-website aur WhatsApp automation messages Hindi, English, ya aapki pasandeeda regional language mein set ho sakte hain.",
  },
];

export const DEFAULT_STORIES: StoryItemDto[] = [
  {
    owner: "Sunita Devi",
    business: "Sunita Chaat Corner",
    duration: "0:32",
    gradient: "linear-gradient(160deg,#0F1D35,#C1272D)",
  },
  {
    owner: "Farhan Sheikh",
    business: "Sheikh Kirana Store",
    duration: "0:41",
    gradient: "linear-gradient(160deg,#182B4D,#F5A623)",
  },
  {
    owner: "Priya Deshmukh",
    business: "Glow Salon",
    duration: "0:38",
    gradient: "linear-gradient(160deg,#C1272D,#0F1D35)",
  },
  {
    owner: "Ananya Kapoor",
    business: "Ananya Boutique",
    duration: "0:29",
    gradient: "linear-gradient(160deg,#2E4571,#FFC85C)",
  },
  {
    owner: "Vikram Mehta",
    business: "The Copper Bowl",
    duration: "0:47",
    gradient: "linear-gradient(160deg,#0F1D35,#2E4571)",
  },
  {
    owner: "Meera Nair",
    business: "Serene Spa & Wellness",
    duration: "0:35",
    gradient: "linear-gradient(160deg,#F5A623,#C1272D)",
  },
];
