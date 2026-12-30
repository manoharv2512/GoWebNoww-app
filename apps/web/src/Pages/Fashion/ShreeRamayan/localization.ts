import { createContext, useContext } from "react";
import type { GroupFilterId, SectionId } from "./data";

export type SrvLanguage = "en" | "hi" | "mr";

export const SRV_LANGUAGE_LABELS: Record<SrvLanguage, string> = {
  en: "English",
  hi: "हिन्दी",
  mr: "मराठी",
};

export const SRV_STORAGE_KEY = "srv-language";

export interface SrvStrings {
  language: string;
  selectLanguage: string;
  brandSubtitle: string;
  skipToCollections: string;

  nav: {
    collections: string;
    story: string;
    reviews: string;
    visit: string;
    bookVisit: string;
    bookStoreVisit: string;
    openMenu: string;
    closeMenu: string;
  };

  hero: {
    address: string;
    headline: Array<{ words: string[]; accent?: boolean }>;
    description: string;
    googleReview: string;
    exploreCollections: string;
    bookStoreVisit: string;
    highlights: string[];
    scroll: string;
  };

  sections: Record<SectionId, { label: string; blurb: string; subtitle: string; badge?: string }>;
  marqueeItems: string[];

  groups: Record<GroupFilterId, { label: string; blurb: string }>;

  collections: {
    eyebrow: string;
    title: string;
    accent: string;
    subtitle: string;
    variety: string;
    varieties: string;
    viewVarieties: string;
    starting: string;
    browseCataloguePrefix: string;
    previousSections: string;
    nextSections: string;
  };

  story: {
    eyebrow: string;
    title: [string, string];
    intro: string;
    paragraphs: string[];
    pillars: Array<{ title: string; text: string }>;
    cta: string;
    quoteText: string;
    quoteBy: string;
  };

  reviews: {
    eyebrow: string;
    title: string;
    accent: string;
    subtitle: string;
    sampleReview: string;
    previousReview: string;
    nextReview: string;
    chooseReview: string;
    readAllReviews: string;
    items: Array<{
      id: string;
      name: string;
      place: string;
      occasion: string;
      text: string;
    }>;
  };

  visit: {
    eyebrow: string;
    title: string;
    accent: string;
    subtitle: string;
    storeHours: string;
    today: string;
    openNowPrefix: string;
    opensTodayPrefix: string;
    closedForToday: string;
    closedToday: string;
    hoursLabels: string[];
    hoursNote: string;
    addressLabel: string;
    parkingLabel: string;
    parkingText: string;
    accessibilityLabel: string;
    accessibilityText: string;
    contactLabel: string;
    getDirections: string;
    bookStoreVisit: string;
    whatsappUs: string;
    googleReviews: string;
    openGoogleMaps: string;
  };

  offers: {
    eyebrow: string;
    title: string;
    accent: string;
    subtitle: string;
    comingSoon: string;
    heading: string;
    body: string;
    teasers: Array<{ emoji: string; title: string; text: string }>;
    getAlerts: string;
    exploreCollections: string;
    cloudTitle: string;
    cloudSub: string;
    cloudAriaLabel: string;
  };

  newsletter: {
    eyebrow: string;
    title: string;
    accent: string;
    description: string;
    emailSrLabel: string;
    placeholder: string;
    notifyMe: string;
    success: string;
    error: string;
  };

  footer: {
    tagline: string;
    explore: string;
    sections: string;
    getInTouch: string;
    allRightsReserved: string;
    poweredBy: string;
  };

  floating: {
    facebook: string;
    instagram: string;
    whatsapp: string;
    saveContact: string;
    openQuickActions: string;
    closeQuickActions: string;
  };

  modals: {
    close: string;
    quickViewPriceNote: string;
    fabricAndWork: string;
    alsoAvailableIn: string;
    colourPreview: string;
    preferToTalk: string;
    whatsappShort: string;
    inquireOnWhatsApp: string;
    visitStoreShort: string;
    viewInStore: string;
    tapToReset: string;
    tapToZoom: string;
    catalogueLabel: string;
    allSectionsCount: string;
    catalogueTitle: string;
    searchPlaceholder: string;
    allFilter: string;
    noMatchesPrefix: string;
    askStylistWhatsApp: string;
    bookAppointmentEyebrow: string;
    bookTitle: string;
    bookAccent: string;
    bookSubtitle: string;
    oneLastStep: string;
    confirmWhatsAppHint: string;
    confirmOnWhatsApp: string;
    done: string;
    yourName: string;
    namePlaceholder: string;
    mobileNumber: string;
    preferredDate: string;
    timeOfDay: string;
    slots: string[];
    lookingFor: string;
    notSureYet: string;
    anythingElse: string;
    optional: string;
    notePlaceholder: string;
    saving: string;
    requestMyVisit: string;
    errName: string;
    errPhone: string;
    errDate: string;
  };

  sectionPage: {
    allCollections: string;
    sectionWord: string;
    bookVisit: string;
    askOnWhatsApp: string;
    variety: string;
    varieties: string;
    tapAnyVariety: string;
    availablePrefix: string;
    availableSuffix: string;
    searchPrefix: string;
    allKidsWear: string;
    boysWear: string;
    girlsWear: string;
    noMatchesPrefix: string;
    noMatchesHint: string;
    clearFilter: string;
    openFullCatalogue: string;
    backToAllSections: string;
    keepExploring: string;
    otherSectionsTitle: string;
    otherSectionsAccent: string;
    otherSectionsSubtitle: string;
    notFoundEyebrow: string;
    notFoundTitle: string;
    notFoundAccent: string;
    notFoundBody: string;
    backToCollections: string;
  };
}

const EN: SrvStrings = {
  language: "Language",
  selectLanguage: "Select language",
  brandSubtitle: "Ethnic couture · Nagpur",
  skipToCollections: "Skip to collections",

  nav: {
    collections: "Collections",
    story: "Our Story",
    reviews: "Reviews",
    visit: "Visit",
    bookVisit: "Book a Visit",
    bookStoreVisit: "Book a Store Visit",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  hero: {
    address:
      "2nd gate, old gate, Punapur Rd, near Bhavani Mata Mandir, Pardi, Nagpur, Maharashtra 440035",
    headline: [
      { words: ["Dressed", "in", "Tradition,"] },
      { words: ["Draped", "in", "Luxury."], accent: true },
    ],
    description:
      "Bridal lehengas, handloom silk sarees, regal sherwanis and festive couture — chosen with care for the celebrations your family will talk about for years.",
    googleReview: "Google Review",
    exploreCollections: "Explore Collections",
    bookStoreVisit: "Book a Store Visit",
    highlights: [
      "Men's · Ladies' · Kids' · Ethnic wear",
      "Bridal & styling appointments",
      "WhatsApp enquiries welcome",
    ],
    scroll: "Scroll",
  },

  sections: {
    sarees: {
      label: "Sarees",
      blurb:
        "Printed, fancy, work, Kanjivaram, Mau-Banarasi, Kath Padar, silk and bridal designer lachas.",
      subtitle:
        "From crisp everyday cottons to heirloom Kanjivarams, Paithani Kath Padar and bridal designer lachas.",
      badge: "12 Varieties",
    },
    "suiting-shirting": {
      label: "Suiting - Shirting",
      blurb:
        "Branded Raymond & Siyaram pant pieces, shirt fabrics, gift combos and kurta-payjama yardage.",
      subtitle:
        "Cut-to-length premium fabrics for tailored office wear, wedding gifting and custom ethnic stitching.",
      badge: "Branded Fabrics",
    },
    "mens-wear": {
      label: "Men's Wear",
      blurb:
        "Formal shirts & pants, casual shirts, jeans, cotton trousers, polo T-shirts, lowers and more.",
      subtitle:
        "Sharp office formals, relaxed weekend essentials and everyday comfort fits for men.",
    },
    "ladies-wear": {
      label: "Ladies' Wear",
      blurb:
        "Kurtis, palazzo & Patiala sets, gharara dresses, gowns, co-ord sets, jeans, tops and one-pieces.",
      subtitle:
        "Everyday elegance and occasion silhouettes — ethnic sets, fusion co-ords and western essentials.",
      badge: "Most Popular",
    },
    "kids-wear": {
      label: "Kid's Wear",
      blurb:
        "Complete wardrobes for boys & girls — baba suits, 5-piece sets, frocks, ghararas, jeans and partywear.",
      subtitle:
        "Bright, comfortable clothing for boys and girls — from everyday cotton playwear to wedding celebrations.",
      badge: "Boy's & Girl's",
    },
    hosiery: {
      label: "Hosiery",
      blurb:
        "Men's, ladies' and kids' innerwear, blouse pieces, shawls, socks, lungis, dupattas and dhotis.",
      subtitle:
        "Trusted daily essentials, traditional drapes and family comfortwear under one roof.",
    },
    "ethnic-wear": {
      label: "Ethnic Wear",
      blurb:
        "Men's 5-piece sets, open Jodhpuris, kurta payjamas, jacket sets, Modi jackets and blazers.",
      subtitle:
        "Regal festive and groom-side silhouettes tailored for weddings, pujas and family functions.",
      badge: "Wedding Edit",
    },
    "winter-wear": {
      label: "Winter Wear",
      blurb:
        "Warm woolen sweaters, jackets, caps, cozy hoodies and classic button-front cardigans.",
      subtitle:
        "Soft, dependable winter layers for crisp Nagpur mornings and family travel.",
    },
    raincoat: {
      label: "Raincoat",
      blurb:
        "Long ladies raincoats, skirt-suit raincoats, men's pant-shirt sets and kids' monsoon wear.",
      subtitle:
        "Weather-ready waterproof protection for men, women and school-going kids all monsoon long.",
    },
    "ladies-hand-bags": {
      label: "Ladies Hand Bags",
      blurb:
        "Fancy leather bags, ladies wallet pouches, embellished clutch bags and everyday fancy handbags.",
      subtitle:
        "Finishing touches for festive looks, wedding gifting and effortless daily carry.",
      badge: "Accessories",
    },
  },

  marqueeItems: [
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
  ],

  groups: {
    all: {
      label: "All Sections",
      blurb:
        "Explore all 10 curated departments under one roof — tap any section to view every variety inside.",
    },
    women: {
      label: "Women",
      blurb:
        "Heritage sarees, everyday kurtis, festive dresses and statement handbags crafted for every occasion.",
    },
    men: {
      label: "Men",
      blurb:
        "Raymond & Siyaram fabrics, crisp formals, casual staples and regal ethnic wear for every celebration.",
    },
    "kids-family": {
      label: "Kids & More",
      blurb:
        "Complete boy's and girl's wardrobes, hosiery essentials, warm winter wear and reliable rainwear.",
    },
  },

  collections: {
    eyebrow: "Highlighted Collections",
    title: "Our Store",
    accent: "Sections",
    subtitle:
      "From heritage sarees and Raymond suiting to kids' wardrobes, winter layers and bridal handbags — select any section to explore every variety.",
    variety: "variety",
    varieties: "varieties",
    viewVarieties: "View varieties",
    starting: "Starting",
    browseCataloguePrefix: "Browse the full catalogue",
    previousSections: "Previous sections",
    nextSections: "Next sections",
  },

  story: {
    eyebrow: "Our Story",
    title: ["Heritage, woven", "thread by thread."],
    intro:
      "Every celebration in a family — a wedding, a naming ceremony, Diwali, a first Navratri — begins with the right outfit. That is the thought behind every shelf at Shree Ramayan Vastralaya.",
    paragraphs: [
      "Our racks carry the weaves India is known for — Paithani from Maharashtra, Kanjeevaram from Tamil Nadu, Banarasi from Varanasi — alongside sherwanis, lehengas and everyday family wear, all under one roof in Nagpur.",
      "We believe buying clothes should feel like being looked after: unhurried trials, honest advice on colour and fit, and an eye for the small details that make an outfit yours.",
    ],
    pillars: [
      {
        title: "Hand-picked weaves",
        text: "Silks and brocades chosen for feel, finish and the way they drape.",
      },
      {
        title: "Fit & finishing",
        text: "Trials, alterations and styling advice so every piece sits just right.",
      },
      {
        title: "Whole-family dressing",
        text: "Men’s, ladies’, kids’ and ethnic wear — the whole family in one visit.",
      },
    ],
    cta: "Come say namaste",
    quoteText: "A good garment is remembered long after the celebration ends.",
    quoteBy: "The Ramayan Vastralaya way",
  },

  reviews: {
    eyebrow: "Customer Reviews",
    title: "Words from",
    accent: "our families",
    subtitle:
      "Every outfit has a story behind it. Here is what our customers say about shopping with us.",
    sampleReview: "Sample review",
    previousReview: "Previous review",
    nextReview: "Next review",
    chooseReview: "Choose a review",
    readAllReviews: "Read all reviews on Google",
    items: [
      {
        id: "r1",
        name: "Priya D.",
        place: "Nagpur",
        occasion: "Bridal shopping",
        text: "We walked in for one lehenga and walked out with outfits for the whole family. Nobody rushed us, and the zari work in person is nothing like photos.",
      },
      {
        id: "r2",
        name: "Rohit M.",
        place: "Nagpur",
        occasion: "Groom's sherwani",
        text: "Found my sherwani in a single visit. The team understood exactly the royal-but-not-heavy look I wanted.",
      },
      {
        id: "r3",
        name: "Sunita K.",
        place: "Nagpur",
        occasion: "Silk sarees",
        text: "The Paithani collection is a joy to browse. They explained every weave patiently — I felt like I was learning, not being sold to.",
      },
      {
        id: "r4",
        name: "Anjali & Family",
        place: "Nagpur",
        occasion: "Festive shopping",
        text: "Diwali shopping for six people, done in one evening. Kids’ wear, kurtas, sarees — everything under one roof.",
      },
      {
        id: "r5",
        name: "Vikram S.",
        place: "Nagpur",
        occasion: "Anniversary gifting",
        text: "Picked a saree as an anniversary gift for my parents. The guidance on colours and the gift packing made it effortless.",
      },
    ],
  },

  visit: {
    eyebrow: "Location & Essential Info",
    title: "Find us in",
    accent: "Nagpur",
    subtitle:
      "Walk in any day, or book a slot and we’ll keep trial rooms and the right pieces ready for you.",
    storeHours: "Store hours",
    today: "Today",
    openNowPrefix: "Open now · closes",
    opensTodayPrefix: "Opens today at",
    closedForToday: "Closed for today",
    closedToday: "Closed today",
    hoursLabels: ["Monday – Saturday", "Sunday"],
    hoursNote:
      "Extended hours during festive weeks — call or WhatsApp to confirm.",
    addressLabel: "Address",
    parkingLabel: "Parking",
    parkingText:
      "Two-wheeler and car parking near the store — [add the nearest lot or landmark].",
    accessibilityLabel: "Accessibility",
    accessibilityText:
      "Step-free entrance with seating and trial rooms on the ground floor — [edit to match your store].",
    contactLabel: "Contact",
    getDirections: "Get directions",
    bookStoreVisit: "Book a store visit",
    whatsappUs: "WhatsApp us",
    googleReviews: "Google reviews",
    openGoogleMaps: "Open in Google Maps",
  },

  offers: {
    eyebrow: "Offer Zone",
    title: "Exciting",
    accent: "Offers",
    subtitle:
      "Something special is being stitched together for your next celebration at Shree Ramayan Vastralaya.",
    comingSoon: "Coming Soon",
    heading: "Offer Coming Soon",
    body: "Festive discounts, wedding shopping bundles and exclusive in-store surprises are on their way. Stay connected with us on WhatsApp to be the first to unlock them when they go live.",
    teasers: [
      {
        emoji: "🪔",
        title: "Festive Specials",
        text: "Curated Diwali, Navratri & seasonal ethnic deals.",
      },
      {
        emoji: "💍",
        title: "Wedding Combos",
        text: "Exclusive family & bridal trousseau bundles.",
      },
      {
        emoji: "✨",
        title: "First-Access Drops",
        text: "Limited-time in-store discounts announced first on WhatsApp.",
      },
    ],
    getAlerts: "Get Offer Alerts",
    exploreCollections: "Explore Collections",
    cloudTitle: "Offers",
    cloudSub: "Coming Soon",
    cloudAriaLabel: "Go to Offers section",
  },

  newsletter: {
    eyebrow: "Festive & wedding season",
    title: "Festive previews,",
    accent: "first.",
    description:
      "Be the first to see our Navratri, Diwali and wedding-season arrivals — one occasional message, no spam.",
    emailSrLabel: "Email address",
    placeholder: "you@example.com",
    notifyMe: "Notify me",
    success: "Dhanyavaad! You’re on the list.",
    error: "Please enter a valid email address.",
  },

  footer: {
    tagline:
      "Ethnic couture & everyday elegance for the whole family. All 10 departments — all under one roof in Nagpur.",
    explore: "Explore",
    sections: "Sections",
    getInTouch: "Get in touch",
    allRightsReserved: "All rights reserved.",
    poweredBy: "Powered by",
  },

  floating: {
    facebook: "Facebook",
    instagram: "Instagram",
    whatsapp: "WhatsApp",
    saveContact: "Save Contact",
    openQuickActions: "Open quick actions",
    closeQuickActions: "Close quick actions",
  },

  modals: {
    close: "Close",
    quickViewPriceNote: "Indicative price · final price confirmed in store",
    fabricAndWork: "Fabric & work",
    alsoAvailableIn: "Also available in",
    colourPreview: "Colour preview",
    preferToTalk: "Prefer to talk?",
    whatsappShort: "WhatsApp",
    inquireOnWhatsApp: "Inquire on WhatsApp",
    visitStoreShort: "Visit store",
    viewInStore: "View in store",
    tapToReset: "Tap to reset",
    tapToZoom: "Tap to zoom",
    catalogueLabel: "Product catalogue",
    allSectionsCount: "All 10 sections",
    catalogueTitle: "Product Catalogue",
    searchPlaceholder: "Search saree, kurti, Raymond, frock, hoodie…",
    allFilter: "All",
    noMatchesPrefix: "Nothing matches",
    askStylistWhatsApp: "Can’t decide? Ask our stylist on WhatsApp",
    bookAppointmentEyebrow: "Personal appointment",
    bookTitle: "Book a",
    bookAccent: "store visit",
    bookSubtitle:
      "Tell us when you’re coming and what you’re looking for — we’ll keep trial rooms and the right pieces ready.",
    oneLastStep: "One last step,",
    confirmWhatsAppHint:
      "Send your details on WhatsApp so our team can confirm your slot for",
    confirmOnWhatsApp: "Confirm on WhatsApp",
    done: "Done",
    yourName: "Your name",
    namePlaceholder: "e.g. Priya Deshmukh",
    mobileNumber: "Mobile number",
    preferredDate: "Preferred date",
    timeOfDay: "Time of day",
    slots: ["Morning", "Afternoon", "Evening"],
    lookingFor: "I’m looking for",
    notSureYet: "Not sure yet",
    anythingElse: "Anything we should know?",
    optional: "(optional)",
    notePlaceholder: "Occasion, budget, number of people coming…",
    saving: "Saving…",
    requestMyVisit: "Request my visit",
    errName: "Please enter your name.",
    errPhone: "Enter a valid 10-digit mobile number.",
    errDate: "Pick today or a later date.",
  },

  sectionPage: {
    allCollections: "All Collections",
    sectionWord: "Section",
    bookVisit: "Book a Visit",
    askOnWhatsApp: "Ask on WhatsApp",
    variety: "Variety",
    varieties: "Varieties",
    tapAnyVariety: "Tap any variety for details",
    availablePrefix: "Available",
    availableSuffix: "Varieties",
    searchPrefix: "Search",
    allKidsWear: "All Kid's Wear",
    boysWear: "Boy's Wear",
    girlsWear: "Girl's Wear",
    noMatchesPrefix: "No varieties match",
    noMatchesHint:
      "Try clearing your search or ask us directly on WhatsApp.",
    clearFilter: "Clear filter",
    openFullCatalogue: "Open full catalogue drawer",
    backToAllSections: "Back to all sections",
    keepExploring: "Keep Exploring",
    otherSectionsTitle: "Other Store",
    otherSectionsAccent: "Sections",
    otherSectionsSubtitle:
      "Jump straight into another department — every section opens with its full variety range.",
    notFoundEyebrow: "Section not found",
    notFoundTitle: "We couldn’t find that",
    notFoundAccent: "section.",
    notFoundBody:
      "Explore all 10 departments back on our Highlighted Collections showcase.",
    backToCollections: "Back to Highlighted Collections",
  },
};

const HI: SrvStrings = {
  language: "भाषा",
  selectLanguage: "भाषा चुनें",
  brandSubtitle: "एथनिक वस्त्र · नागपुर",
  skipToCollections: "कलेक्शन पर जाएँ",

  nav: {
    collections: "कलेक्शन",
    story: "हमारी कहानी",
    reviews: "समीक्षाएँ",
    visit: "पधारें",
    bookVisit: "विज़िट बुक करें",
    bookStoreVisit: "स्टोर विज़िट बुक करें",
    openMenu: "मेनू खोलें",
    closeMenu: "मेनू बंद करें",
  },

  hero: {
    address:
      "दूसरा गेट, पुराना गेट, पुनापुर रोड, भवानी माता मंदिर के पास, पारडी, नागपुर, महाराष्ट्र 440035",
    headline: [
      { words: ["परंपरा", "का", "परिधान,"] },
      { words: ["राजसी", "वैभव", "का", "स्पर्श."], accent: true },
    ],
    description:
      "दुल्हन के लहंगे, हैंडलूम सिल्क साड़ियाँ, शाही शेरवानियाँ और त्योहारी परिधान — आपके परिवार के हर खास उत्सव के लिए बड़े जतन से चुने गए।",
    googleReview: "Google समीक्षा",
    exploreCollections: "कलेक्शन देखें",
    bookStoreVisit: "स्टोर विज़िट बुक करें",
    highlights: [
      "पुरुष · महिला · बच्चे · एथनिक वेयर",
      "ब्राइडल व स्टाइलिंग अपॉइंटमेंट",
      "WhatsApp पर पूछताछ उपलब्ध",
    ],
    scroll: "नीचे स्क्रॉल करें",
  },

  sections: {
    sarees: {
      label: "साड़ियाँ",
      blurb:
        "प्रिंटेड, फैंसी, वर्क, कांजीवरम, मऊ-बनारसी, काठ पदर, सिल्क और ब्राइडल डिज़ाइनर लाचा।",
      subtitle:
        "रोज़मर्रा की हल्की कॉटन से लेकर कांजीवरम, पैठणी काठ पदर और ब्राइडल डिज़ाइनर लाचा तक।",
      badge: "12 वैरायटी",
    },
    "suiting-shirting": {
      label: "सूटिंग - शर्टिंग",
      blurb:
        "रेमंड व सियाराम के पैंट पीस, शर्ट फैब्रिक, गिफ्ट कॉम्बो और कुर्ता-पजामा कपड़ा।",
      subtitle:
        "ऑफिस वेयर, शादी के उपहार और कस्टम सिलाई के लिए प्रीमियम कट-पीस फैब्रिक।",
      badge: "ब्रांडेड फैब्रिक",
    },
    "mens-wear": {
      label: "मेंस वेयर",
      blurb:
        "फॉर्मल शर्ट व पैंट, कैज़ुअल शर्ट, जींस, कॉटन ट्राउज़र, पोलो टी-शर्ट और लोअर।",
      subtitle:
        "पुरुषों के लिए स्मार्ट ऑफिस फॉर्मल, आरामदायक वीकेंड और रोज़मर्रा के परिधान।",
    },
    "ladies-wear": {
      label: "लेडीज़ वेयर",
      blurb:
        "कुर्ती, पलाज़ो व पटियाला सेट, शरारा-गरारा, गाउन, को-ऑर्ड सेट, जींस और टॉप।",
      subtitle:
        "हर दिन की शालीनता और खास अवसरों के लिए एथनिक व वेस्टर्न कलेक्शन।",
      badge: "सबसे लोकप्रिय",
    },
    "kids-wear": {
      label: "किड्स वेयर",
      blurb:
        "लड़कों व लड़कियों के लिए बाबा सूट, 5-पीस सेट, फ्रॉक, गरारा, जींस और पार्टीवेयर।",
      subtitle:
        "बच्चों के लिए आरामदायक कॉटन कपड़ों से लेकर शादी के रंग-बिरंगे परिधान।",
      badge: "लड़के व लड़कियाँ",
    },
    hosiery: {
      label: "होज़ियरी",
      blurb:
        "पुरुष, महिला व बच्चों के इनरवेयर, ब्लाउज़ पीस, शॉल, मोज़े, लुंगी, दुपट्टा और धोती।",
      subtitle:
        "एक ही छत के नीचे भरोसेमंद रोज़मर्रा के परिधान और पारंपरिक वस्त्र।",
    },
    "ethnic-wear": {
      label: "एथनिक वेयर",
      blurb:
        "पुरुषों के 5-पीस सेट, ओपन जोधपुरी, कुर्ता-पजामा, जैकेट सेट, मोदी जैकेट और ब्लेज़र।",
      subtitle:
        "शादी, पूजा और पारिवारिक समारोहों के लिए शाही व आकर्षक पारंपरिक परिधान।",
      badge: "वेडिंग एडिट",
    },
    "winter-wear": {
      label: "विंटर वेयर",
      blurb:
        "गर्म ऊनी स्वेटर, जैकेट, टोपी, आरामदायक हुडी और क्लासिक कार्डिगन।",
      subtitle:
        "नागपुर की ठंडी सुबह और पारिवारिक सफर के लिए मुलायम व गर्म कपड़े।",
    },
    raincoat: {
      label: "रेनकोट",
      blurb:
        "लेडीज़ लॉन्ग रेनकोट, स्कर्ट-सूट रेनकोट, मेंस पैंट-शर्ट सेट और किड्स मानसून वेयर।",
      subtitle:
        "पूरे मानसून के लिए पुरुषों, महिलाओं और बच्चों हेतु भरोसेमंद वॉटरप्रूफ सुरक्षा।",
    },
    "ladies-hand-bags": {
      label: "लेडीज़ हैंडबैग्स",
      blurb:
        "फैंसी लेदर बैग, वॉलेट पाउच, जड़ाऊ क्लच बैग और रोज़मर्रा के स्टाइलिश हैंडबैग।",
      subtitle:
        "त्योहारी लुक, शादी के उपहार और रोज़मर्रा के उपयोग के लिए खूबसूरत बैग्स।",
      badge: "एक्सेसरीज़",
    },
  },

  marqueeItems: [
    "साड़ियाँ",
    "सूटिंग व शर्टिंग",
    "मेंस वेयर",
    "लेडीज़ वेयर",
    "किड्स वेयर",
    "होज़ियरी",
    "एथनिक वेयर",
    "विंटर वेयर",
    "रेनकोट",
    "लेडीज़ हैंडबैग्स",
  ],

  groups: {
    all: {
      label: "सभी विभाग",
      blurb:
        "एक ही छत के नीचे हमारे सभी 10 विभाग देखें — किसी भी विभाग पर टैप कर सभी वैरायटी जानें।",
    },
    women: {
      label: "महिलाएँ",
      blurb:
        "पारंपरिक साड़ियाँ, रोज़मर्रा की कुर्तियाँ, त्योहारी ड्रेस और हर मौके के लिए आकर्षक हैंडबैग।",
    },
    men: {
      label: "पुरुष",
      blurb:
        "रेमंड व सियाराम फैब्रिक, स्मार्ट फॉर्मल, कैज़ुअल और हर उत्सव के लिए शाही एथनिक परिधान।",
    },
    "kids-family": {
      label: "बच्चे व अन्य",
      blurb:
        "लड़कों व लड़कियों के कपड़े, होज़ियरी, गर्म विंटर वेयर और भरोसेमंद रेनवेयर।",
    },
  },

  collections: {
    eyebrow: "प्रमुख कलेक्शन",
    title: "हमारे स्टोर",
    accent: "विभाग",
    subtitle:
      "विरासती साड़ियों और रेमंड सूटिंग से लेकर बच्चों के कपड़ों, विंटर वेयर और ब्राइडल हैंडबैग तक — हर वैरायटी देखने के लिए कोई भी विभाग चुनें।",
    variety: "वैरायटी",
    varieties: "वैरायटी",
    viewVarieties: "वैरायटी देखें",
    starting: "शुरुआत",
    browseCataloguePrefix: "पूरा कैटलॉग देखें",
    previousSections: "पिछले विभाग",
    nextSections: "अगले विभाग",
  },

  story: {
    eyebrow: "हमारी कहानी",
    title: ["परंपरा, बुनी हुई", "हर एक धागे में."],
    intro:
      "परिवार का हर उत्सव — शादी, नामकरण, दिवाली या पहली नवरात्रि — सही परिधान से शुरू होता है। यही सोच श्री रामायण वस्त्रालय की हर शेल्फ के पीछे है।",
    paragraphs: [
      "हमारे यहाँ भारत की प्रसिद्ध बुनाई — महाराष्ट्र की पैठणी, तमिलनाडु की कांजीवरम, वाराणसी की बनारसी — के साथ शेरवानी, लहंगे और पूरे परिवार के रोज़मर्रा के परिधान एक ही छत के नीचे मिलते हैं।",
      "हमारा मानना है कि खरीदारी आराम और भरोसे का अनुभव होनी चाहिए: बिना जल्दबाज़ी के ट्रायल, रंग व फिटिंग पर सही सलाह और हर बारीकी पर पूरा ध्यान।",
    ],
    pillars: [
      {
        title: "हाथ से चुनी बुनाई",
        text: "रेशम और ब्रोकेड जिन्हें छूकर और पहनकर असली खूबसूरती का एहसास हो।",
      },
      {
        title: "फिटिंग और फिनिशिंग",
        text: "ट्रायल, अल्टरेशन और स्टाइलिंग की सलाह ताकि हर परिधान एकदम परफेक्ट लगे।",
      },
      {
        title: "पूरे परिवार का परिधान",
        text: "पुरुष, महिला, बच्चे और एथनिक वेयर — एक ही विज़िट में पूरे परिवार की खरीदारी।",
      },
    ],
    cta: "स्टोर पर पधारें",
    quoteText: "एक अच्छा परिधान उत्सव बीत जाने के बाद भी हमेशा याद रहता है।",
    quoteBy: "श्री रामायण वस्त्रालय की परंपरा",
  },

  reviews: {
    eyebrow: "ग्राहक समीक्षाएँ",
    title: "हमारे परिवारों के",
    accent: "विचार",
    subtitle:
      "हर परिधान के पीछे एक कहानी होती है। जानिए हमारे ग्राहक हमारे साथ खरीदारी के बारे में क्या कहते हैं।",
    sampleReview: "नमूना समीक्षा",
    previousReview: "पिछली समीक्षा",
    nextReview: "अगली समीक्षा",
    chooseReview: "समीक्षा चुनें",
    readAllReviews: "Google पर सभी समीक्षाएँ पढ़ें",
    items: [
      {
        id: "r1",
        name: "प्रिया डी.",
        place: "नागपुर",
        occasion: "ब्राइडल शॉपिंग",
        text: "हम एक लहंगा देखने आए थे और पूरे परिवार के कपड़े लेकर गए। किसी ने जल्दबाज़ी नहीं की और ज़री का काम असल में बेहद खूबसूरत है।",
      },
      {
        id: "r2",
        name: "रोहित एम.",
        place: "नागपुर",
        occasion: "दूल्हे की शेरवानी",
        text: "एक ही विज़िट में मेरी पसंदीदा शेरवानी मिल गई। टीम ने बिल्कुल वही रॉयल लेकिन हल्का लुक समझा जैसा मुझे चाहिए था।",
      },
      {
        id: "r3",
        name: "सुनीता के.",
        place: "नागपुर",
        occasion: "सिल्क साड़ियाँ",
        text: "पैठणी कलेक्शन देखकर मन खुश हो गया। हर बुनाई को बड़े धैर्य से समझाया — बिल्कुल अपने जैसा अनुभव मिला।",
      },
      {
        id: "r4",
        name: "अंजलि और परिवार",
        place: "नागपुर",
        occasion: "त्योहारी खरीदारी",
        text: "छह लोगों की दिवाली शॉपिंग एक ही शाम में पूरी हो गई। बच्चों के कपड़े, कुर्ते, साड़ियाँ — सब कुछ एक ही छत के नीचे।",
      },
      {
        id: "r5",
        name: "विक्रम एस.",
        place: "नागपुर",
        occasion: "सालगिरह उपहार",
        text: "माता-पिता की सालगिरह के लिए साड़ी ली। रंग चुनने में मदद और खूबसूरत गिफ्ट पैकिंग से काम बहुत आसान हो गया।",
      },
    ],
  },

  visit: {
    eyebrow: "स्थान और ज़रूरी जानकारी",
    title: "हमसे मिलें",
    accent: "नागपुर में",
    subtitle:
      "किसी भी दिन पधारें, या पहले से स्लॉट बुक करें ताकि हम ट्रायल रूम और सही परिधान तैयार रख सकें।",
    storeHours: "स्टोर का समय",
    today: "आज",
    openNowPrefix: "अभी खुला है · बंद होगा",
    opensTodayPrefix: "आज खुलेगा",
    closedForToday: "आज के लिए बंद",
    closedToday: "आज बंद है",
    hoursLabels: ["सोमवार – शनिवार", "रविवार"],
    hoursNote:
      "त्योहारों के दौरान बढ़ा हुआ समय — पुष्टि के लिए कॉल या WhatsApp करें।",
    addressLabel: "पता",
    parkingLabel: "पार्किंग",
    parkingText: "स्टोर के पास दोपहिया और कार पार्किंग उपलब्ध।",
    accessibilityLabel: "सुविधा",
    accessibilityText:
      "ग्राउंड फ्लोर पर बैठने की व्यवस्था और ट्रायल रूम की सुविधा उपलब्ध।",
    contactLabel: "संपर्क",
    getDirections: "रास्ता देखें",
    bookStoreVisit: "स्टोर विज़िट बुक करें",
    whatsappUs: "WhatsApp करें",
    googleReviews: "Google समीक्षाएँ",
    openGoogleMaps: "Google Maps में खोलें",
  },

  offers: {
    eyebrow: "ऑफ़र ज़ोन",
    title: "शानदार",
    accent: "ऑफ़र्स",
    subtitle:
      "श्री रामायण वस्त्रालय में आपके अगले उत्सव के लिए कुछ खास तैयार हो रहा है।",
    comingSoon: "जल्द आ रहा है",
    heading: "ऑफ़र जल्द आ रहा है",
    body: "त्योहारी छूट, शादी के शॉपिंग बंडल और खास इन-स्टोर सरप्राइज़ जल्द आ रहे हैं। सबसे पहले लाभ उठाने के लिए WhatsApp पर हमसे जुड़े रहें।",
    teasers: [
      {
        emoji: "🪔",
        title: "त्योहारी ऑफ़र्स",
        text: "दिवाली, नवरात्रि और सीज़नल एथनिक कलेक्शन पर खास डील्स।",
      },
      {
        emoji: "💍",
        title: "वेडिंग कॉम्बो",
        text: "परिवार और दुल्हन के लिए खास शॉपिंग बंडल्स।",
      },
      {
        emoji: "✨",
        title: "पहले लाभ पाएँ",
        text: "सीमित समय के डिस्काउंट की जानकारी सबसे पहले WhatsApp पर।",
      },
    ],
    getAlerts: "ऑफ़र अलर्ट पाएँ",
    exploreCollections: "कलेक्शन देखें",
    cloudTitle: "ऑफ़र्स",
    cloudSub: "जल्द आ रहा है",
    cloudAriaLabel: "ऑफ़र सेक्शन पर जाएँ",
  },

  newsletter: {
    eyebrow: "त्योहार और शादी सीज़न",
    title: "नए कलेक्शन की झलक,",
    accent: "सबसे पहले।",
    description:
      "नवरात्रि, दिवाली और शादी सीज़न के नए आगमन सबसे पहले देखें — सिर्फ़ ज़रूरी संदेश, कोई स्पैम नहीं।",
    emailSrLabel: "ईमेल पता",
    placeholder: "you@example.com",
    notifyMe: "सूचित करें",
    success: "धन्यवाद! आपका नाम सूची में जुड़ गया है।",
    error: "कृपया सही ईमेल पता दर्ज करें।",
  },

  footer: {
    tagline:
      "पूरे परिवार के लिए एथनिक वस्त्र और रोज़मर्रा की शालीनता। नागपुर में एक ही छत के नीचे सभी 10 विभाग।",
    explore: "एक्सप्लोर",
    sections: "विभाग",
    getInTouch: "संपर्क करें",
    allRightsReserved: "सर्वाधिकार सुरक्षित।",
    poweredBy: "Powered by",
  },

  floating: {
    facebook: "Facebook",
    instagram: "Instagram",
    whatsapp: "WhatsApp",
    saveContact: "संपर्क सहेजें",
    openQuickActions: "त्वरित विकल्प खोलें",
    closeQuickActions: "त्वरित विकल्प बंद करें",
  },

  modals: {
    close: "बंद करें",
    quickViewPriceNote: "अनुमानित मूल्य · अंतिम मूल्य स्टोर में तय होगा",
    fabricAndWork: "कपड़ा और वर्क",
    alsoAvailableIn: "इन रंगों में भी उपलब्ध",
    colourPreview: "रंग पूर्वावलोकन",
    preferToTalk: "बात करना चाहते हैं?",
    whatsappShort: "WhatsApp",
    inquireOnWhatsApp: "WhatsApp पर पूछें",
    visitStoreShort: "स्टोर आएँ",
    viewInStore: "स्टोर में देखें",
    tapToReset: "रीसेट करने के लिए टैप करें",
    tapToZoom: "ज़ूम करने के लिए टैप करें",
    catalogueLabel: "उत्पाद कैटलॉग",
    allSectionsCount: "सभी 10 विभाग",
    catalogueTitle: "उत्पाद कैटलॉग",
    searchPlaceholder: "साड़ी, कुर्ती, रेमंड, फ्रॉक, हुडी खोजें…",
    allFilter: "सभी",
    noMatchesPrefix: "कोई परिणाम नहीं मिला:",
    askStylistWhatsApp: "तय नहीं कर पा रहे? WhatsApp पर सलाह लें",
    bookAppointmentEyebrow: "व्यक्तिगत अपॉइंटमेंट",
    bookTitle: "बुक करें",
    bookAccent: "स्टोर विज़िट",
    bookSubtitle:
      "बताएँ आप कब आ रहे हैं और क्या देख रहे हैं — हम ट्रायल रूम और सही परिधान तैयार रखेंगे।",
    oneLastStep: "बस एक आखिरी कदम,",
    confirmWhatsAppHint:
      "कृपया WhatsApp पर अपनी जानकारी भेजें ताकि हमारी टीम आपका स्लॉट पक्का कर सके:",
    confirmOnWhatsApp: "WhatsApp पर कन्फर्म करें",
    done: "हो गया",
    yourName: "आपका नाम",
    namePlaceholder: "उदा. प्रिया देशमुख",
    mobileNumber: "मोबाइल नंबर",
    preferredDate: "पसंदीदा तारीख",
    timeOfDay: "समय",
    slots: ["सुबह", "दोपहर", "शाम"],
    lookingFor: "आप क्या देख रहे हैं",
    notSureYet: "अभी तय नहीं है",
    anythingElse: "कुछ और जो हमें जानना चाहिए?",
    optional: "(वैकल्पिक)",
    notePlaceholder: "अवसर, बजट, कितने लोग आ रहे हैं…",
    saving: "सहेजा जा रहा है…",
    requestMyVisit: "विज़िट का अनुरोध करें",
    errName: "कृपया अपना नाम दर्ज करें।",
    errPhone: "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
    errDate: "आज या आगे की तारीख चुनें।",
  },

  sectionPage: {
    allCollections: "सभी कलेक्शन",
    sectionWord: "विभाग",
    bookVisit: "विज़िट बुक करें",
    askOnWhatsApp: "WhatsApp पर पूछें",
    variety: "वैरायटी",
    varieties: "वैरायटी",
    tapAnyVariety: "विवरण देखने के लिए किसी भी वैरायटी पर टैप करें",
    availablePrefix: "उपलब्ध",
    availableSuffix: "वैरायटी",
    searchPrefix: "खोजें",
    allKidsWear: "सभी किड्स वेयर",
    boysWear: "लड़कों के कपड़े",
    girlsWear: "लड़कियों के कपड़े",
    noMatchesPrefix: "कोई वैरायटी नहीं मिली:",
    noMatchesHint: "फ़िल्टर साफ़ करें या सीधे WhatsApp पर हमसे पूछें।",
    clearFilter: "फ़िल्टर हटाएँ",
    openFullCatalogue: "पूरा कैटलॉग खोलें",
    backToAllSections: "सभी विभागों पर लौटें",
    keepExploring: "और देखें",
    otherSectionsTitle: "अन्य स्टोर",
    otherSectionsAccent: "विभाग",
    otherSectionsSubtitle:
      "सीधे किसी दूसरे विभाग में जाएँ — हर विभाग में उसकी पूरी वैरायटी उपलब्ध है।",
    notFoundEyebrow: "विभाग नहीं मिला",
    notFoundTitle: "हमें यह विभाग",
    notFoundAccent: "नहीं मिला।",
    notFoundBody: "हमारे सभी 10 विभाग प्रमुख कलेक्शन पेज पर देखें।",
    backToCollections: "कलेक्शन पर वापस जाएँ",
  },
};

const MR: SrvStrings = {
  language: "भाषा",
  selectLanguage: "भाषा निवडा",
  brandSubtitle: "पारंपरिक वस्त्र · नागपूर",
  skipToCollections: "कलेक्शनकडे जा",

  nav: {
    collections: "कलेक्शन",
    story: "आमची कहाणी",
    reviews: "अभिप्राय",
    visit: "भेट द्या",
    bookVisit: "भेट बुक करा",
    bookStoreVisit: "स्टोअर भेट बुक करा",
    openMenu: "मेनू उघडा",
    closeMenu: "मेनू बंद करा",
  },

  hero: {
    address:
      "दुसरे गेट, जुने गेट, पुनापूर रोड, भवानी माता मंदिराजवळ, पारडी, नागपूर, महाराष्ट्र 440035",
    headline: [
      { words: ["परंपरेचा", "पोशाख,"] },
      { words: ["राजेशाही", "वैभवाचा", "स्पर्श."], accent: true },
    ],
    description:
      "वधूचे लेहेंगे, हातमागाच्या सिल्क साड्या, शाही शेरवान्या आणि सणासुदीचे कपडे — तुमच्या कुटुंबातील प्रत्येक खास सोहळ्यासाठी प्रेमाने निवडलेले.",
    googleReview: "Google अभिप्राय",
    exploreCollections: "कलेक्शन पहा",
    bookStoreVisit: "स्टोअर भेट बुक करा",
    highlights: [
      "पुरुष · महिला · मुले · एथनिक वेअर",
      "ब्रायडल व स्टाइलिंग अपॉइंटमेंट",
      "WhatsApp वर चौकशी उपलब्ध",
    ],
    scroll: "खाली स्क्रोल करा",
  },

  sections: {
    sarees: {
      label: "साड्या",
      blurb:
        "प्रिंटेड, फॅन्सी, वर्क, कांजीवरम, मऊ-बनारसी, काठ पदर, सिल्क आणि ब्रायडल डिझायनर लाचा.",
      subtitle:
        "रोजच्या आरामदायी कॉटनपासून ते कांजीवरम, पैठणी काठ पदर आणि ब्रायडल डिझायनर लाच्यांपर्यंत.",
      badge: "12 प्रकार",
    },
    "suiting-shirting": {
      label: "सूटिंग - शर्टिंग",
      blurb:
        "रेमंड व सियारामचे पँट पीस, शर्ट कापड, गिफ्ट कॉम्बो आणि कुर्ता-पायजामा कापड.",
      subtitle:
        "ऑफिस वेअर, लग्नातील भेटवस्तू आणि खास शिलाईसाठी प्रीमियम कापड.",
      badge: "ब्रँडेड कापड",
    },
    "mens-wear": {
      label: "मेन्स वेअर",
      blurb:
        "फॉर्मल शर्ट व पँट, कॅज्युअल शर्ट, जीन्स, कॉटन ट्राउझर्स, पोलो टी-शर्ट आणि लोअर.",
      subtitle:
        "पुरुषांसाठी स्मार्ट ऑफिस फॉर्मल, आरामदायी वीकेंड आणि रोजचे कपडे.",
    },
    "ladies-wear": {
      label: "लेडीज वेअर",
      blurb:
        "कुर्ती, पलाझो व पटियाला सेट, गरारा ड्रेस, गाऊन, को-ऑर्ड सेट, जीन्स आणि टॉप.",
      subtitle:
        "दररोजचा सुबकपणा आणि खास प्रसंगी शोभणारे पारंपरिक व वेस्टर्न कपडे.",
      badge: "सर्वाधिक लोकप्रिय",
    },
    "kids-wear": {
      label: "किड्स वेअर",
      blurb:
        "मुला-मुलींसाठी बाबा सूट, 5-पीस सेट, फ्रॉक, गरारा, जीन्स आणि पार्टीवेअर.",
      subtitle:
        "लहान मुलांसाठी आरामदायी कॉटन कपड्यांपासून ते लग्नसमारंभाचे आकर्षक पोशाख.",
      badge: "मुले व मुली",
    },
    hosiery: {
      label: "होजिअरी",
      blurb:
        "पुरुष, महिला व मुलांचे इनरवेअर, ब्लाउज पीस, शॉल, मोजे, लुंगी, दुपट्टा आणि धोतर.",
      subtitle:
        "एकाच छताखाली रोजच्या वापरातील विश्वसनीय कपडे आणि पारंपरिक वस्त्रे.",
    },
    "ethnic-wear": {
      label: "एथनिक वेअर",
      blurb:
        "पुरुषांचे 5-पीस सेट, ओपन जोधपुरी, कुर्ता-पायजामा, जॅकेट सेट, मोदी जॅकेट आणि ब्लेझर.",
      subtitle:
        "लग्न, पूजा आणि कौटुंबिक समारंभांसाठी राजेशाही व आकर्षक पारंपरिक पोशाख.",
      badge: "वेडिंग एडिट",
    },
    "winter-wear": {
      label: "विंटर वेअर",
      blurb:
        "उबदार लोकरी स्वेटर, जॅकेट, टोप्या, आरामदायी हुडी आणि क्लासिक कार्डिगन.",
      subtitle:
        "नागपूरच्या थंड सकाळी आणि प्रवासासाठी मऊ व उबदार कपडे.",
    },
    raincoat: {
      label: "रेनकोट",
      blurb:
        "लेडीज लाँग रेनकोट, स्कर्ट-सूट रेनकोट, मेन्स पँट-शर्ट सेट आणि किड्स पावसाळी कपडे.",
      subtitle:
        "संपूर्ण पावसाळ्यासाठी पुरुष, महिला आणि मुलांसाठी टिकाऊ वॉटरप्रूफ संरक्षण.",
    },
    "ladies-hand-bags": {
      label: "लेडीज हँडबॅग्ज",
      blurb:
        "फॅन्सी लेदर बॅग, वॉलेट पाऊच, भरतकाम केलेल्या क्लच बॅग आणि रोजच्या स्टायलिश हँडबॅग्ज.",
      subtitle:
        "सणासुदीच्या लूकसाठी, भेटवस्तूंसाठी आणि रोजच्या वापरासाठी सुंदर बॅग्ज.",
      badge: "अॅक्सेसरीज",
    },
  },

  marqueeItems: [
    "साड्या",
    "सूटिंग व शर्टिंग",
    "मेन्स वेअर",
    "लेडीज वेअर",
    "किड्स वेअर",
    "होजिअरी",
    "एथनिक वेअर",
    "विंटर वेअर",
    "रेनकोट",
    "लेडीज हँडबॅग्ज",
  ],

  groups: {
    all: {
      label: "सर्व विभाग",
      blurb:
        "एकाच छताखाली आमचे सर्व 10 विभाग पहा — प्रत्येक विभागातील सर्व प्रकार पाहण्यासाठी क्लिक करा.",
    },
    women: {
      label: "महिला",
      blurb:
        "पारंपरिक साड्या, रोजच्या कुर्ती, सणासुदीचे ड्रेस आणि प्रत्येक प्रसंगासाठी आकर्षक हँडबॅग्ज.",
    },
    men: {
      label: "पुरुष",
      blurb:
        "रेमंड व सियाराम कापड, स्मार्ट फॉर्मल, कॅज्युअल आणि प्रत्येक सोहळ्यासाठी राजेशाही पोशाख.",
    },
    "kids-family": {
      label: "मुले व इतर",
      blurb:
        "मुले व मुलींचे संपूर्ण वॉर्डरोब, होजिअरी, उबदार विंटर वेअर आणि टिकाऊ रेनवेअर.",
    },
  },

  collections: {
    eyebrow: "प्रमुख कलेक्शन",
    title: "आमचे स्टोअर",
    accent: "विभाग",
    subtitle:
      "पारंपरिक साड्या व रेमंड सूटिंगपासून मुलांचे कपडे, विंटर वेअर आणि ब्रायडल हँडबॅग्जपर्यंत — सर्व प्रकार पाहण्यासाठी विभाग निवडा.",
    variety: "प्रकार",
    varieties: "प्रकार",
    viewVarieties: "प्रकार पहा",
    starting: "सुरुवात",
    browseCataloguePrefix: "संपूर्ण कॅटलॉग पहा",
    previousSections: "मागील विभाग",
    nextSections: "पुढील विभाग",
  },

  story: {
    eyebrow: "आमची कहाणी",
    title: ["परंपरा, विणलेली", "प्रत्येक धाग्यात."],
    intro:
      "कुटुंबातील प्रत्येक सोहळा — लग्न, बारसे, दिवाळी किंवा पहिली नवरात्री — योग्य पोशाखापासून सुरू होतो. हाच विचार श्री रामायण वस्त्रालयाच्या प्रत्येक कपाटामागे आहे.",
    paragraphs: [
      "आमच्याकडे भारतातील प्रसिद्ध विणकाम — महाराष्ट्राची पैठणी, तामिळनाडूची कांजीवरम, वाराणसीची बनारसी — यासोबत शेरवान्या, लेहेंगे आणि संपूर्ण कुटुंबाचे रोजचे कपडे एकाच छताखाली मिळतात.",
      "आमचा विश्वास आहे की खरेदी म्हणजे आपुलकीचा अनुभव असावा: घाईगडबड न करता ट्रायल, रंग व फिटिंगवर प्रामाणिक सल्ला आणि प्रत्येक बारीकसारीक गोष्टीकडे लक्ष.",
    ],
    pillars: [
      {
        title: "हाताने निवडलेले विणकाम",
        text: "स्पर्श, फिनिशिंग आणि सुंदर ड्रेपसाठी खास निवडलेले सिल्क व ब्रोकेड.",
      },
      {
        title: "फिटिंग आणि फिनिशिंग",
        text: "ट्रायल, अल्टरेशन आणि स्टाइलिंगचा सल्ला जेणेकरून प्रत्येक पोशाख परफेक्ट बसेल.",
      },
      {
        title: "संपूर्ण कुटुंबाचे कपडे",
        text: "पुरुष, महिला, मुले आणि एथनिक वेअर — एकाच भेटीत संपूर्ण कुटुंबाची खरेदी.",
      },
    ],
    cta: "स्टोअरला नक्की भेट द्या",
    quoteText: "एक चांगला पोशाख सोहळा संपल्यानंतरही दीर्घकाळ लक्षात राहतो.",
    quoteBy: "श्री रामायण वस्त्रालयाची परंपरा",
  },

  reviews: {
    eyebrow: "ग्राहक अभिप्राय",
    title: "आमच्या कुटुंबांचे",
    accent: "अनुभव",
    subtitle:
      "प्रत्येक पोशाखामागे एक खास आठवण असते. आमचे ग्राहक आमच्याबद्दल काय म्हणतात ते वाचा.",
    sampleReview: "नमुना अभिप्राय",
    previousReview: "मागील अभिप्राय",
    nextReview: "पुढील अभिप्राय",
    chooseReview: "अभिप्राय निवडा",
    readAllReviews: "Google वर सर्व अभिप्राय वाचा",
    items: [
      {
        id: "r1",
        name: "प्रिया डी.",
        place: "नागपूर",
        occasion: "ब्रायडल शॉपिंग",
        text: "आम्ही एका लेहेंग्यासाठी आलो होतो आणि संपूर्ण कुटुंबाचे कपडे घेऊन गेलो. कोणीही घाई केली नाही आणि प्रत्यक्ष जरी वर्क खूपच सुंदर आहे.",
      },
      {
        id: "r2",
        name: "रोहित एम.",
        place: "नागपूर",
        occasion: "नवरदेवाची शेरवानी",
        text: "एकाच भेटीत मला हवी तशी शेरवानी मिळाली. टीमने मला हवा असलेला राजेशाही पण हलका लूक अचूक ओळखला.",
      },
      {
        id: "r3",
        name: "सुनिता के.",
        place: "नागपूर",
        occasion: "सिल्क साड्या",
        text: "पैठणी कलेक्शन पाहून मन प्रसन्न झाले. प्रत्येक विणकाम त्यांनी शांतपणे समजावून सांगितले — खूप छान अनुभव मिळाला.",
      },
      {
        id: "r4",
        name: "अंजली आणि कुटुंब",
        place: "नागपूर",
        occasion: "सणासुदीची खरेदी",
        text: "सहा जणांची दिवाळी शॉपिंग एकाच संध्याकाळी पूर्ण झाली. मुलांचे कपडे, कुर्ते, साड्या — सर्व काही एकाच छताखाली.",
      },
      {
        id: "r5",
        name: "विक्रम एस.",
        place: "नागपूर",
        occasion: "लग्नाच्या वाढदिवसाची भेट",
        text: "आई-बाबांसाठी साडी घेतली. रंग निवडण्यात मदत आणि सुंदर गिफ्ट पॅकिंगमुळे खूप सोपे झाले.",
      },
    ],
  },

  visit: {
    eyebrow: "स्थान आणि महत्त्वाची माहिती",
    title: "आम्हाला भेटा",
    accent: "नागपूरमध्ये",
    subtitle:
      "कोणत्याही दिवशी या, किंवा आधीच वेळ बुक करा म्हणजे आम्ही ट्रायल रूम आणि योग्य कपडे तयार ठेवू.",
    storeHours: "स्टोअरची वेळ",
    today: "आज",
    openNowPrefix: "सध्या उघडे · बंद होईल",
    opensTodayPrefix: "आज उघडेल",
    closedForToday: "आजसाठी बंद",
    closedToday: "आज बंद",
    hoursLabels: ["सोमवार – शनिवार", "रविवार"],
    hoursNote:
      "सणासुदीच्या दिवसांत वाढीव वेळ — खात्रीसाठी कॉल किंवा WhatsApp करा.",
    addressLabel: "पत्ता",
    parkingLabel: "पार्किंग",
    parkingText: "स्टोअरजवळ दुचाकी आणि चारचाकी पार्किंग उपलब्ध.",
    accessibilityLabel: "सोयीसुविधा",
    accessibilityText:
      "तळमजल्यावर बसण्याची सोय आणि ट्रायल रूम उपलब्ध.",
    contactLabel: "संपर्क",
    getDirections: "दिशा पहा",
    bookStoreVisit: "स्टोअर भेट बुक करा",
    whatsappUs: "WhatsApp करा",
    googleReviews: "Google अभिप्राय",
    openGoogleMaps: "Google Maps मध्ये उघडा",
  },

  offers: {
    eyebrow: "ऑफर झोन",
    title: "आकर्षक",
    accent: "ऑफर्स",
    subtitle:
      "श्री रामायण वस्त्रालयात तुमच्या पुढील सोहळ्यासाठी काहीतरी खास तयार होत आहे.",
    comingSoon: "लवकरच येत आहे",
    heading: "ऑफर लवकरच येत आहे",
    body: "सणासुदीच्या सवलती, लग्नाचे शॉपिंग बंडल्स आणि खास इन-स्टोअर सरप्राईझ लवकरच येत आहेत. सर्वप्रथम माहिती मिळवण्यासाठी WhatsApp वर संपर्कात रहा.",
    teasers: [
      {
        emoji: "🪔",
        title: "सणासुदीच्या ऑफर्स",
        text: "दिवाळी, नवरात्री आणि सीझनल एथनिक कलेक्शनवर खास सवलती.",
      },
      {
        emoji: "💍",
        title: "वेडिंग कॉम्बो",
        text: "कुटुंब आणि वधूसाठी खास शॉपिंग बंडल्स.",
      },
      {
        emoji: "✨",
        title: "प्रथम लाभ घ्या",
        text: "मर्यादित कालावधीच्या सवलतींची माहिती प्रथम WhatsApp वर.",
      },
    ],
    getAlerts: "ऑफर अलर्ट मिळवा",
    exploreCollections: "कलेक्शन पहा",
    cloudTitle: "ऑफर्स",
    cloudSub: "लवकरच येत आहे",
    cloudAriaLabel: "ऑफर सेक्शनकडे जा",
  },

  newsletter: {
    eyebrow: "सण आणि लग्नसराई",
    title: "नवीन कलेक्शनची झलक,",
    accent: "सर्वप्रथम.",
    description:
      "नवरात्री, दिवाळी आणि लग्नसराईतील नवीन कलेक्शन सर्वप्रथम पहा — फक्त महत्त्वाचे संदेश, स्पॅम नाही.",
    emailSrLabel: "ईमेल पत्ता",
    placeholder: "you@example.com",
    notifyMe: "कळवा",
    success: "धन्यवाद! तुमचे नाव यादीत जोडले गेले आहे.",
    error: "कृपया योग्य ईमेल पत्ता टाका.",
  },

  footer: {
    tagline:
      "संपूर्ण कुटुंबासाठी पारंपरिक वस्त्रे आणि रोजचा सुबकपणा. नागपूरमध्ये एकाच छताखाली सर्व 10 विभाग.",
    explore: "एक्सप्लोर",
    sections: "विभाग",
    getInTouch: "संपर्क साधा",
    allRightsReserved: "सर्व हक्क राखीव.",
    poweredBy: "Powered by",
  },

  floating: {
    facebook: "Facebook",
    instagram: "Instagram",
    whatsapp: "WhatsApp",
    saveContact: "संपर्क जतन करा",
    openQuickActions: "द्रुत पर्याय उघडा",
    closeQuickActions: "द्रुत पर्याय बंद करा",
  },

  modals: {
    close: "बंद करा",
    quickViewPriceNote: "अंदाजित किंमत · अंतिम किंमत स्टोअरमध्ये ठरेल",
    fabricAndWork: "कापड आणि वर्क",
    alsoAvailableIn: "या रंगांतही उपलब्ध",
    colourPreview: "रंग पूर्वावलोकन",
    preferToTalk: "बोलायला आवडेल का?",
    whatsappShort: "WhatsApp",
    inquireOnWhatsApp: "WhatsApp वर विचारा",
    visitStoreShort: "स्टोअरला या",
    viewInStore: "स्टोअरमध्ये पहा",
    tapToReset: "रीसेट करण्यासाठी टॅप करा",
    tapToZoom: "झूम करण्यासाठी टॅप करा",
    catalogueLabel: "उत्पादन कॅटलॉग",
    allSectionsCount: "सर्व 10 विभाग",
    catalogueTitle: "उत्पादन कॅटलॉग",
    searchPlaceholder: "साडी, कुर्ती, रेमंड, फ्रॉक, हुडी शोधा…",
    allFilter: "सर्व",
    noMatchesPrefix: "काहीही आढळले नाही:",
    askStylistWhatsApp: "निवडायला मदत हवी? WhatsApp वर विचारा",
    bookAppointmentEyebrow: "वैयक्तिक अपॉइंटमेंट",
    bookTitle: "बुक करा",
    bookAccent: "स्टोअर भेट",
    bookSubtitle:
      "तुम्ही कधी येणार आहात आणि काय पाहत आहात ते सांगा — आम्ही ट्रायल रूम आणि योग्य कपडे तयार ठेवू.",
    oneLastStep: "फक्त एक शेवटचा टप्पा,",
    confirmWhatsAppHint:
      "तुमची माहिती WhatsApp वर पाठवा जेणेकरून आमची टीम तुमची वेळ निश्चित करू शकेल:",
    confirmOnWhatsApp: "WhatsApp वर निश्चित करा",
    done: "पूर्ण झाले",
    yourName: "तुमचे नाव",
    namePlaceholder: "उदा. प्रिया देशमुख",
    mobileNumber: "मोबाईल नंबर",
    preferredDate: "पसंतीची तारीख",
    timeOfDay: "वेळ",
    slots: ["सकाळ", "दुपार", "संध्याकाळ"],
    lookingFor: "तुम्ही काय शोधत आहात",
    notSureYet: "अजून ठरवले नाही",
    anythingElse: "आणखी काही सांगायचे आहे का?",
    optional: "(ऐच्छिक)",
    notePlaceholder: "प्रसंग, बजेट, किती जण येणार आहात…",
    saving: "जतन करत आहे…",
    requestMyVisit: "भेटीची विनंती करा",
    errName: "कृपया तुमचे नाव टाका.",
    errPhone: "कृपया योग्य 10 अंकी मोबाईल नंबर टाका.",
    errDate: "आजची किंवा पुढील तारीख निवडा.",
  },

  sectionPage: {
    allCollections: "सर्व कलेक्शन",
    sectionWord: "विभाग",
    bookVisit: "भेट बुक करा",
    askOnWhatsApp: "WhatsApp वर विचारा",
    variety: "प्रकार",
    varieties: "प्रकार",
    tapAnyVariety: "माहितीसाठी कोणत्याही प्रकारावर टॅप करा",
    availablePrefix: "उपलब्ध",
    availableSuffix: "प्रकार",
    searchPrefix: "शोधा",
    allKidsWear: "सर्व किड्स वेअर",
    boysWear: "मुलांचे कपडे",
    girlsWear: "मुलींचे कपडे",
    noMatchesPrefix: "कोणतेही प्रकार सापडले नाहीत:",
    noMatchesHint: "फिल्टर काढा किंवा थेट WhatsApp वर विचारा.",
    clearFilter: "फिल्टर काढा",
    openFullCatalogue: "संपूर्ण कॅटलॉग उघडा",
    backToAllSections: "सर्व विभागांकडे परत जा",
    keepExploring: "आणखी पहा",
    otherSectionsTitle: "इतर स्टोअर",
    otherSectionsAccent: "विभाग",
    otherSectionsSubtitle:
      "थेट दुसऱ्या विभागात जा — प्रत्येक विभागात त्याचे सर्व प्रकार उपलब्ध आहेत.",
    notFoundEyebrow: "विभाग सापडला नाही",
    notFoundTitle: "आम्हाला हा विभाग",
    notFoundAccent: "सापडला नाही.",
    notFoundBody: "आमचे सर्व 10 विभाग प्रमुख कलेक्शन पेजवर पहा.",
    backToCollections: "कलेक्शनकडे परत जा",
  },
};

export const SRV_TRANSLATIONS: Record<SrvLanguage, SrvStrings> = {
  en: EN,
  hi: HI,
  mr: MR,
};

export interface SrvLanguageContextValue {
  language: SrvLanguage;
  strings: SrvStrings;
  setLanguage: (lang: SrvLanguage) => void;
}

export const SrvLanguageContext = createContext<SrvLanguageContextValue | null>(
  null
);

export function getInitialSrvLanguage(): SrvLanguage {
  if (typeof window === "undefined") return "hi";
  try {
    const saved = window.localStorage.getItem(SRV_STORAGE_KEY);
    if (saved === "en" || saved === "hi" || saved === "mr") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "hi";
}

export function useSrvLanguage(): SrvLanguageContextValue {
  const ctx = useContext(SrvLanguageContext);
  if (!ctx) {
    throw new Error("useSrvLanguage must be used inside <SrvLanguageProvider>");
  }
  return ctx;
}
