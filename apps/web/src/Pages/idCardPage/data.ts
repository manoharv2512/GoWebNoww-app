/* All copy and lists for the Knectaa One-Tap ID page live here. */

export const SITE_URL = "https://www.knectaa.com/";
export const EMAIL = "getInfoKnectaa@gmail.com";
export const WA_URL = "https://wa.me/919225193354";
export const WA_DEMO_URL =
  "https://wa.me/919225193354?text=Namaste%2C%20mujhe%20Knectaa%20NFC%20ID%20card%20ka%20demo%20chahiye";

export const PAGE_TITLE = "Knectaa One-Tap ID — NFC Smart ID Card for Schools & Institutes";
export const PAGE_DESC =
  "Knectaa NFC Smart ID Card: ek tap mein student ki poori pehchaan, digital attendance, emergency info aur library, bus, gate access — school aur institutes ke liye.";

export const NAV_LINKS = [
  { label: "← knectaa.com", href: SITE_URL },
  { label: "Card Details", href: "#anatomy" },
  { label: "One Tap", href: "#tap" },
  { label: "Attendance", href: "#attendance" },
  { label: "Use Cases", href: "#usecases" },
  { label: "Free Demo", href: "#contact", cta: true },
];

export const LANYARD_COLOURS = [
  { id: "violet", label: "Violet lanyard", a: "var(--color-accent-primary)", t: "#fff" },
  { id: "mint", label: "Mint lanyard", a: "var(--color-accent-secondary)", t: "var(--color-text-on-light)" },
  { id: "gold", label: "Gold lanyard", a: "var(--color-accent-tertiary)", t: "var(--color-text-on-light)" },
  { id: "pink", label: "Pink lanyard", a: "var(--color-accent-quaternary)", t: "#fff" },
];

export const HERO_CHIPS: [string, string][] = [
  ["85.6 × 54", "mm"],
  ["NFC", "+ QR"],
  ["0", "app install"],
  ["Vertical", "design"],
  ["Lanyard", "+ clip"],
];

export const MARQUEE_EN = [
  "Digital Attendance", "Library Check-out", "Bus Tracking", "Emergency Info",
  "Exam Hall Entry", "Canteen & Fees", "Gate Access", "Lost Card Return",
];
export const MARQUEE_HI = [
  "डिजिटल पहचान · Digital Presence", "स्मार्ट विज़िटिंग कार्ड · NFC Card",
  "स्मार्ट स्टैंडी · Tap Display", "सुपर QR · All-in-One QR",
  "डिजिटल ग्राहक डायरी · Smart CRM",
];

export const COMPARE_ROWS: [string, string][] = [
  ["Paper register mein roz attendance", "Gate pe tap, attendance apne aap darj"],
  ["Parents ko late pata chalta hai", "Pahunchte hi WhatsApp alert"],
  ["Emergency mein guardian ka number dhundhna", "Tap karo, number aur blood group saamne"],
  ["Card kho gaya toh kisi ko pata nahi", "Milne wala tap kare, seedha school office tak"],
  ["Detail badli toh naya card print", "Profile online update, card wahi rehta hai"],
];

export type Side = "front" | "back";
export interface Field {
  key: string;
  num: string;
  title: string;
  desc: string;
  side: Side;
  heading?: string; // starts a new group in the list
}

export const FIELDS: Field[] = [
  { key: "photo", num: "01", title: "Student Photograph", desc: "Recent, saaf passport-size photo", side: "front", heading: "Front · Student Personal Information" },
  { key: "name", num: "02", title: "Full Name", desc: "Student ka poora pehla aur aakhri naam", side: "front" },
  { key: "class", num: "03", title: "Class & Section", desc: "Jaise Class X – B", side: "front" },
  { key: "roll", num: "04", title: "Roll / Admission Number", desc: "Har student ki unique ID", side: "front" },
  { key: "dob", num: "05", title: "Date of Birth", desc: "Age aur identity verify karne ke liye", side: "front" },
  { key: "address", num: "06", title: "Residential Address", desc: "Ghar ka poora pata", side: "back", heading: "Back · Emergency, Contact & Security" },
  { key: "emergency", num: "07", title: "Emergency Phone Number(s)", desc: "Parents, guardian ya transport desk", side: "back" },
  { key: "blood", num: "08", title: "Blood Group", desc: "Emergency mein sabse zaroori medical detail", side: "back" },
  { key: "medical", num: "09", title: "Medical Notes (optional)", desc: "Gambhir allergy ya chronic condition", side: "back" },
  { key: "qr", num: "10", title: "QR Code / Barcode", desc: "Gate, attendance aur library scan ke liye", side: "back" },
  { key: "sign", num: "11", title: "Principal's Signature / Stamp", desc: "Card ko authentic banane ke liye", side: "back" },
  { key: "disclaimer", num: "12", title: "Emergency Disclaimer", desc: "“Mile toh office ko return karein” + helpline aur email", side: "back" },
  { key: "lanyard", num: "13", title: "Lanyard Slot & Ribbon", desc: "Card ke upar slot, ribbon aur metal clip se gale mein latkane ke liye", side: "front", heading: "Hardware · Lanyard & Ribbon" },
];

export const TAP_STEPS: [string, string][] = [
  ["1", "Card paas laao"],
  ["2", "Phone vibrate karta hai"],
  ["3", "Profile + attendance ho gayi"],
];

export const ATT_POINTS: [string, string][] = [
  ["Live dashboard:", "kitne present, kitne late, ek nazar mein."],
  ["Parents ko turant alert:", "“Aarav school pahunch gaya” WhatsApp pe."],
  ["Proxy attendance khatam:", "har card sirf ek student ka hota hai."],
  ["Reports apne aap:", "class-wise, monthly, ek click mein export."],
];

export const PEOPLE: [string, string][] = [
  ["Aarav D.", "X-B"], ["Diya P.", "IX-A"], ["Kabir S.", "VIII-C"], ["Ananya R.", "X-A"],
  ["Vihaan M.", "VII-B"], ["Isha K.", "XI-Sci"], ["Rohan T.", "IX-C"], ["Meera J.", "VIII-A"],
  ["Arjun N.", "XII-Com"], ["Saanvi B.", "VI-A"], ["Yash G.", "X-C"], ["Priya L.", "VII-A"],
];

export const USE_CASES: { ico: string; tag: string; title: string; text: string; delay?: string }[] = [
  { ico: "🚪", tag: "गेट एंट्री", title: "Gate Access", text: "Aane-jaane ka record apne aap. Visitor aur student ka alag log." },
  { ico: "📚", tag: "लाइब्रेरी", title: "Library Check-out", text: "Card tap karo, kitaab issue. Wapas karo, return darj. Koi register nahi.", delay: ".06s" },
  { ico: "🚌", tag: "स्कूल बस", title: "Bus & Transport", text: "Kaun bus mein chadha aur kaun utra, parents ko pata rehta hai.", delay: ".12s" },
  { ico: "🆘", tag: "आपातकालीन जानकारी", title: "Emergency Info", text: "Blood group, allergy aur guardian ka number, ek tap pe saamne.", delay: ".18s" },
  { ico: "🍽️", tag: "कैंटीन और फीस", title: "Canteen & Fees", text: "Cashless canteen aur fee status, bina paise ya parchi ke." },
  { ico: "📝", tag: "परीक्षा हॉल", title: "Exam Hall Entry", text: "Hall ticket aur identity ek hi tap mein verify, impersonation ka darr nahi.", delay: ".06s" },
  { ico: "🎟️", tag: "कार्यक्रम और लैब", title: "Events & Labs", text: "Annual day, sports, lab ya computer room, entry sirf tap se.", delay: ".12s" },
  { ico: "🔁", tag: "खोया कार्ड वापसी", title: "Lost Card Return", text: "Milne wala tap kare toh sirf school office ka helpline dikhe, aur kuch nahi.", delay: ".18s" },
];

export const ORGS = ["🏫 Schools", "🎓 Colleges", "📖 Coaching Classes", "🏢 Corporate Staff", "🏠 Hostels", "🏥 Hospitals"];

export const PRIVACY_LEVELS: { color: string; level: string; title: string; items: string[]; delay?: string }[] = [
  { color: "var(--color-accent-secondary)", level: "LEVEL 1 · KOI BHI", title: "Public Tap", items: ["School ka naam aur logo", "Student ka pehla naam", "School helpline", "“Office ko return karein” message"] },
  { color: "var(--color-accent-primary)", level: "LEVEL 2 · STAFF", title: "Authorised Staff", items: ["Poora student profile", "Attendance aur gate log", "Library aur fee status", "Sirf login ke baad"], delay: ".1s" },
  { color: "var(--color-accent-quaternary)", level: "LEVEL 3 · EMERGENCY", title: "Emergency Tap", items: ["Blood group", "Allergy aur medical notes", "Guardian ke phone number", "Sirf zaroorat ke waqt"], delay: ".2s" },
];

export const SPECS: [string, string][] = [
  ["Size", "85.6 mm × 54 mm (3.375″ × 2.125″), standard CR80 card size"],
  ["Orientation", "Vertical (portrait), gale mein lanyard ya ID holder ke liye"],
  ["Lanyard", "Ribbon lanyard + metal clip, school ke rang aur naam ke saath print ho sakta hai"],
  ["Slot", "Card ke upar lanyard slot punched, taaki card seedha clip se latak sake"],
  ["Technology", "NFC chip + QR / barcode, ek hi card mein"],
  ["Print", "Dono side full-colour: photo, naam, class, signature, helpline"],
  ["Personalised", "Har student ke liye alag naam, photo, ID number aur QR"],
  ["Works with", "NFC wale zyadatar modern smartphones, koi app nahi chahiye"],
  ["Powered by", "Knectaa digital profile, dashboard aur alerts"],
];

export const HOW_STEPS: { num: string; title: string; text: string; delay?: string }[] = [
  { num: "01", title: "List Bhejo", text: "Student ka naam, class, photo aur contact details ek sheet mein." },
  { num: "02", title: "Card Banta Hai", text: "Design, print, lanyard aur har card mein NFC profile link encode hota hai.", delay: ".08s" },
  { num: "03", title: "Students Tap Karte Hain", text: "Gate, library, bus, jahan reader ya phone ho, wahin kaam karta hai.", delay: ".16s" },
  { num: "04", title: "Dashboard & Alerts", text: "Attendance, reports aur parent alerts apne aap chalte hain.", delay: ".24s" },
];

export const FOOTER_SERVICES: { label: string; href: string }[] = [
  { label: "Website", href: SITE_URL },
  { label: "Digital Presence", href: SITE_URL },
  { label: "NFC ID Card", href: "#top" },
  { label: "NFC Business Card", href: SITE_URL },
  { label: "Smart Standee", href: SITE_URL },
  { label: "Super QR", href: SITE_URL },
];