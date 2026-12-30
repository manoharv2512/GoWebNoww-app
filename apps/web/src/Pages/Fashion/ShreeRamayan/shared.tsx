import React, {
  memo,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ModalContext,
  useActiveSection,
  useModal,
  type ModalContextValue,
  type ModalEntry,
} from "./hooks";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  SRV_LANGUAGE_LABELS,
  SRV_STORAGE_KEY,
  SRV_TRANSLATIONS,
  SrvLanguageContext,
  getInitialSrvLanguage,
  useSrvLanguage,
  type SrvLanguage,
  type SrvLanguageContextValue,
} from "./localization";
import {
  BASE_PATH,
  EMAIL_RE,
  FOOTER_LINKS,
  NAV_LINKS,
  PRODUCTS,
  SECTIONS,
  STORE,
  VISIT_INTERESTS,
  VISIT_SLOTS,
  cn,
  downloadStoreContactVCard,
  formatDateShort,
  formatINR,
  getProductInquiryText,
  getSectionLabel,
  getTodayISO,
  getWhatsAppUrl,
  normalizeIndianPhone,
  saveLead,
  type FabricPattern,
  type IconName,
  type Product,
  type SectionId,
} from "./data";

/* ==========================================================================
   Icons
   ========================================================================== */

const PHONE_PATH =
  "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";

const ICON_PATHS: Record<IconName, React.ReactNode> = {
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  "arrow-left": <path d="M19 12H5M11 6l-6 6 6 6" />,
  "arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
  phone: <path d={PHONE_PATH} />,
  whatsapp: (
    <>
      <path d="M3 21l1.65-4.95A8.5 8.5 0 1 1 8 19.4L3 21z" />
      <g transform="translate(6.6 6.6) scale(.45)">
        <path d={PHONE_PATH} />
      </g>
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  facebook: (
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  ),
  "map-pin": (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  car: (
    <>
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </>
  ),
  accessibility: (
    <>
      <circle cx="16" cy="4" r="1" />
      <path d="m18 19 1-7-6 1" />
      <path d="m5 8 3-3 5.5 3-2.36 3.5" />
      <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
      <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
    </>
  ),
  star: (
    <path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6-4.8-4.6 6.6-.9z" />
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  catalog: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path d="M8 3v18M12 8h5M12 12h5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
    </>
  ),
  gem: (
    <>
      <path d="M6 3h12l4 6-10 13L2 9z" />
      <path d="M11 3 8 9l4 13 4-13-3-6M2 9h20" />
    </>
  ),
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
  ),
  check: <path d="m5 12 5 5L20 7" />,
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  expand: <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  send: <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  sparkles: (
    <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
  ),
  "user-plus": (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6M22 11h-6" />
    </>
  ),
};

export function Icon({
  name,
  size = 20,
  className = "",
  strokeWidth = 1.75,
  filled = false,
}: {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
  filled?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {ICON_PATHS[name] || null}
    </svg>
  );
}

/* ==========================================================================
   Language Provider (context, translations & hook live in ./localization.ts)
   ========================================================================== */

export function SrvLanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguageState] = useState<SrvLanguage>(
    getInitialSrvLanguage
  );

  const setLanguage = useCallback((next: SrvLanguage) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem(SRV_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const prevLang = document.documentElement.lang;
    document.documentElement.lang = language;
    return () => {
      document.documentElement.lang = prevLang;
    };
  }, [language]);

  const value = useMemo<SrvLanguageContextValue>(
    () => ({
      language,
      strings: SRV_TRANSLATIONS[language],
      setLanguage,
    }),
    [language, setLanguage]
  );

  return (
    <SrvLanguageContext.Provider value={value}>
      {children}
    </SrvLanguageContext.Provider>
  );
}

/* ==========================================================================
   Modal Provider (context & hooks live in ./hooks.ts for Fast Refresh)
   ========================================================================== */

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [stack, setStack] = useState<ModalEntry[]>([]);
  const [catalogInitialSection, setCatalogInitialSection] = useState<
    "all" | SectionId
  >("all");
  const counterRef = useRef(0);

  const push = useCallback(
    (type: ModalEntry["type"], extra: Omit<ModalEntry, "id" | "type"> = {}) => {
      counterRef.current += 1;
      const id = `${type}-${counterRef.current}`;
      setStack((prev) => [...prev, { id, type, ...extra }]);
    },
    []
  );

  const close = useCallback(() => setStack((prev) => prev.slice(0, -1)), []);
  const closeAll = useCallback(() => setStack([]), []);

  const value = useMemo<ModalContextValue>(
    () => ({
      stack,
      close,
      closeAll,
      openQuickView: (product: Product) => push("quickview", { product }),
      openCatalog: (initialSection: "all" | SectionId = "all") => {
        setCatalogInitialSection(initialSection);
        push("catalog");
      },
      openVisit: (preset = "general") => push("visit", { preset }),
      catalogInitialSection,
    }),
    [stack, push, close, closeAll, catalogInitialSection]
  );

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
}

/* ==========================================================================
   Shared Primitives
   ========================================================================== */

const BTN_BASE =
  "group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-medium tracking-wide transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zari";
const BTN_SIZES = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-[15px]",
};
const BTN_VARIANTS = {
  primary:
    "bg-[linear-gradient(120deg,#e9c46a,#d9a93f_45%,#b98a2a)] text-ink shadow-[0_10px_30px_-8px_rgba(217,169,63,.6)]",
  ghost:
    "border border-white/30 bg-white/5 text-white backdrop-blur-md hover:bg-white/15",
  dark: "bg-ink text-ivory hover:bg-wine",
  outline: "border border-ink/25 text-ink hover:bg-ink hover:text-ivory",
  whatsapp:
    "bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,.6)] hover:bg-[#1ebe5a]",
};

type BaseButtonProps = {
  variant?: keyof typeof BTN_VARIANTS;
  size?: keyof typeof BTN_SIZES;
  className?: string;
  children: React.ReactNode;
};

type ActionButtonProps =
  | (BaseButtonProps & {
      as?: "button";
      onClick?: React.MouseEventHandler<HTMLButtonElement>;
      type?: "button" | "submit" | "reset";
      disabled?: boolean;
      "aria-label"?: string;
    })
  | (BaseButtonProps & {
      as: "a";
      href: string;
      target?: string;
      rel?: string;
      onClick?: React.MouseEventHandler<HTMLAnchorElement>;
      "aria-label"?: string;
    });

export function ActionButton(props: ActionButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;

  const classes = cn(BTN_BASE, BTN_SIZES[size], BTN_VARIANTS[variant], className);
  const inner = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent,rgba(255,255,255,.35),transparent)] transition-transform duration-700 group-hover:translate-x-full"
      />
    </>
  );

  if (props.as === "a") {
    return (
      <motion.a
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={classes}
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        aria-label={props["aria-label"]}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={classes}
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props["aria-label"]}
    >
      {inner}
    </motion.button>
  );
}

export function Reveal({
  as = "div",
  delay = 0,
  y = 32,
  className,
  children,
}: {
  as?: "div" | "li";
  delay?: number;
  y?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const motionProps = {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
    className,
  };

  if (as === "li") {
    return <motion.li {...motionProps}>{children}</motion.li>;
  }
  return <motion.div {...motionProps}>{children}</motion.div>;
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = "center",
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
}) {
  const isDark = tone === "dark";
  return (
    <Reveal
      className={cn(
        align === "center" ? "mx-auto text-center" : "text-left",
        "max-w-3xl",
        className
      )}
    >
      <div
        className={cn(
          "mb-5 flex items-center gap-4",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-px w-10 bg-zari" />
        <span
          className={cn(
            "text-[11px] font-semibold uppercase tracking-[.32em]",
            isDark ? "text-zari-soft" : "text-maroon"
          )}
        >
          {eyebrow}
        </span>
        <span
          className={cn("h-px w-10 bg-zari", align !== "center" && "hidden")}
        />
      </div>
      <h2
        className={cn(
          "font-display text-[length:clamp(2.4rem,6vw,4.4rem)] font-medium leading-[1.02] tracking-tight",
          isDark ? "text-ivory" : "text-ink"
        )}
      >
        {title}{" "}
        {accent && (
          <em
            className={cn(
              "font-normal italic",
              isDark ? "text-zari-soft" : "text-rani"
            )}
          >
            {accent}
          </em>
        )}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed md:text-lg",
            isDark ? "text-white/70" : "text-ink/65"
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export function ZariStrip({ className = "" }: { className?: string }) {
  return <div className={`zari-strip ${className}`} aria-hidden="true" />;
}

export function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.6"
      aria-hidden="true"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 100 100)`}>
          <ellipse cx="100" cy="46" rx="11" ry="34" />
          <circle cx="100" cy="16" r="3" />
        </g>
      ))}
      <circle cx="100" cy="100" r="30" />
      <circle cx="100" cy="100" r="58" strokeDasharray="2 5" />
      <circle cx="100" cy="100" r="92" />
    </svg>
  );
}

/* ==========================================================================
   Procedural SVG Fabric Artwork
   ========================================================================== */

const ART_W = 400;
const ART_H = 500;

interface PatternProps {
  id: string;
  base: string;
  border: string;
  zari: string;
}

function CornerDots({
  fill,
  r = 1.8,
  size = 44,
  opacity = 0.7,
}: {
  fill: string;
  r?: number;
  size?: number;
  opacity?: number;
}) {
  return (
    <g fill={fill} opacity={opacity}>
      <circle cx="0" cy="0" r={r} />
      <circle cx={size} cy="0" r={r} />
      <circle cx="0" cy={size} r={r} />
      <circle cx={size} cy={size} r={r} />
    </g>
  );
}

function LehengaPattern({ id, base, border, zari }: PatternProps) {
  return (
    <>
      <defs>
        <pattern
          id={`${id}-motif`}
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke={zari} strokeWidth="1.2" opacity=".95">
            <circle cx="32" cy="32" r="15" />
          </g>
          <circle cx="32" cy="32" r="3" fill={zari} />
          <g fill={zari} opacity=".6">
            <ellipse cx="32" cy="19" rx="3.2" ry="7" />
            <ellipse cx="32" cy="45" rx="3.2" ry="7" />
            <ellipse cx="19" cy="32" rx="7" ry="3.2" />
            <ellipse cx="45" cy="32" rx="7" ry="3.2" />
          </g>
          <CornerDots fill={zari} r={2} size={64} opacity={1} />
        </pattern>
        <pattern
          id={`${id}-diamond`}
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(0 350)"
        >
          <path
            d="M13 2 L24 13 L13 24 L2 13 Z"
            fill="none"
            stroke={zari}
            strokeWidth="1.1"
          />
          <circle cx="13" cy="13" r="2" fill={zari} />
        </pattern>
        <pattern
          id={`${id}-scallop`}
          width="36"
          height="22"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(0 350)"
        >
          <path d="M0 22 A18 18 0 0 1 36 22 Z" fill={zari} />
        </pattern>
      </defs>
      <rect width={ART_W} height={ART_H} fill={base} />
      <rect width={ART_W} height={ART_H} fill={`url(#${id}-motif)`} />
      <rect y="350" width={ART_W} height="150" fill={border} />
      <rect
        y="350"
        width={ART_W}
        height="150"
        fill={`url(#${id}-diamond)`}
        opacity=".9"
      />
      <rect y="350" width={ART_W} height="22" fill={`url(#${id}-scallop)`} />
      <rect y="378" width={ART_W} height="2" fill={zari} />
      <rect y="478" width={ART_W} height="3" fill={zari} />
    </>
  );
}

function VelvetPattern({ id, base, border, zari }: PatternProps) {
  return (
    <>
      <defs>
        <pattern
          id={`${id}-emboss`}
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M18 0 L36 18 L18 36 L0 18 Z"
            fill="none"
            stroke="#fff"
            strokeOpacity=".08"
            strokeWidth="1.2"
          />
          <circle cx="18" cy="18" r="1.7" fill={zari} opacity=".85" />
        </pattern>
        <radialGradient id={`${id}-pile`} cx=".38" cy=".28" r=".95">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset="1" stopColor="#000" stopOpacity=".38" />
        </radialGradient>
        <pattern
          id={`${id}-hem`}
          width="30"
          height="30"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(0 380)"
        >
          <circle cx="15" cy="15" r="3.4" fill={zari} />
          <circle cx="0" cy="0" r="1.6" fill={zari} opacity=".8" />
          <circle cx="30" cy="30" r="1.6" fill={zari} opacity=".8" />
        </pattern>
      </defs>
      <rect width={ART_W} height={ART_H} fill={base} />
      <rect width={ART_W} height={ART_H} fill={`url(#${id}-emboss)`} />
      <rect width={ART_W} height={ART_H} fill={`url(#${id}-pile)`} />
      <rect y="380" width={ART_W} height="120" fill={border} />
      <rect y="380" width={ART_W} height="120" fill={`url(#${id}-hem)`} />
      <rect y="384" width={ART_W} height="2.5" fill={zari} />
      <rect y="486" width={ART_W} height="3" fill={zari} />
    </>
  );
}

function SilkPattern({ id, base, border, zari }: PatternProps) {
  return (
    <>
      <defs>
        <pattern
          id={`${id}-buta`}
          width="44"
          height="44"
          patternUnits="userSpaceOnUse"
        >
          <rect
            x="17"
            y="17"
            width="10"
            height="10"
            transform="rotate(45 22 22)"
            fill={zari}
            opacity=".9"
          />
          <circle cx="22" cy="22" r="2" fill={base} />
          <CornerDots fill={zari} r={1.8} size={44} opacity={0.7} />
        </pattern>
        <pattern
          id={`${id}-temple`}
          width="40"
          height="26"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(0 372)"
        >
          <path d="M0 0 L20 22 L40 0 Z" fill={zari} />
          <path d="M0 26 L20 8 L40 26 Z" fill={zari} opacity=".35" />
        </pattern>
      </defs>
      <rect width={ART_W} height={ART_H} fill={base} />
      <rect width={ART_W} height={ART_H} fill={`url(#${id}-buta)`} />
      <rect y="372" width={ART_W} height="128" fill={border} />
      <rect y="372" width={ART_W} height="26" fill={`url(#${id}-temple)`} />
      <rect y="404" width={ART_W} height="2.5" fill={zari} />
      <rect y="420" width={ART_W} height="52" fill={zari} opacity=".18" />
      <rect y="480" width={ART_W} height="3" fill={zari} />
    </>
  );
}

function PaithaniPattern({ id, base, border, zari }: PatternProps) {
  return (
    <>
      <defs>
        <pattern
          id={`${id}-lattice`}
          width="50"
          height="50"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M25 0 L50 25 L25 50 L0 25 Z"
            fill="none"
            stroke={zari}
            strokeWidth="1"
            opacity=".6"
          />
          <circle cx="25" cy="25" r="4" fill={zari} opacity=".9" />
          <circle cx="25" cy="25" r="1.6" fill={base} />
        </pattern>
        <pattern
          id={`${id}-eye`}
          width="44"
          height="64"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(0 360)"
        >
          <ellipse
            cx="22"
            cy="30"
            rx="13"
            ry="20"
            fill="none"
            stroke={zari}
            strokeWidth="1.6"
          />
          <ellipse cx="22" cy="30" rx="8" ry="13" fill="#0F6B73" />
          <ellipse cx="22" cy="30" rx="3.4" ry="6" fill={zari} />
        </pattern>
      </defs>
      <rect width={ART_W} height={ART_H} fill={base} />
      <rect width={ART_W} height={ART_H} fill={`url(#${id}-lattice)`} />
      <rect y="360" width={ART_W} height="140" fill={border} />
      <rect y="360" width={ART_W} height="140" fill={`url(#${id}-eye)`} />
      <rect y="364" width={ART_W} height="2.5" fill={zari} />
      <rect y="490" width={ART_W} height="3" fill={zari} />
    </>
  );
}

function SherwaniPattern({ id, base, border, zari }: PatternProps) {
  return (
    <>
      <defs>
        <pattern
          id={`${id}-thread`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M8 2 L14 8 L8 14 L2 8 Z"
            fill="none"
            stroke={zari}
            strokeWidth="1"
          />
        </pattern>
        <linearGradient id={`${id}-cloth`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".16" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".1" />
          <stop offset="1" stopColor="#000" stopOpacity=".16" />
        </linearGradient>
      </defs>
      <rect width={ART_W} height={ART_H} fill={base} />
      <rect width={ART_W} height={ART_H} fill={`url(#${id}-cloth)`} />
      <rect
        x="96"
        y="90"
        width="64"
        height="400"
        fill={`url(#${id}-thread)`}
        opacity=".8"
      />
      <rect
        x="240"
        y="90"
        width="64"
        height="400"
        fill={`url(#${id}-thread)`}
        opacity=".8"
      />
      <rect x="186" y="60" width="28" height="440" fill={zari} opacity=".22" />
      <rect x="185" y="60" width="2" height="440" fill={zari} />
      <rect x="213" y="60" width="2" height="440" fill={zari} />
      {[96, 150, 204, 258, 312, 366, 420, 474].map((cy) => (
        <g key={cy}>
          <circle cx="200" cy={cy} r="7" fill={zari} />
          <circle cx="200" cy={cy} r="3" fill={base} opacity=".55" />
        </g>
      ))}
      <path d="M110 0 Q200 120 290 0 Z" fill={border} />
      <path d="M110 0 Q200 120 290 0" fill="none" stroke={zari} strokeWidth="3" />
      <path
        d="M128 0 Q200 96 272 0"
        fill="none"
        stroke={zari}
        strokeWidth="1"
        opacity=".7"
      />
    </>
  );
}

function BandhaniPattern({ id, base, border, zari }: PatternProps) {
  return (
    <>
      <defs>
        <pattern
          id={`${id}-bd`}
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="28" cy="28" r="10" fill={border} opacity=".92" />
          <g fill={zari}>
            <circle cx="28" cy="28" r="2.8" />
            <circle cx="28" cy="16" r="1.8" />
            <circle cx="28" cy="40" r="1.8" />
            <circle cx="16" cy="28" r="1.8" />
            <circle cx="40" cy="28" r="1.8" />
          </g>
          <CornerDots fill={zari} r={2.2} size={56} opacity={0.95} />
        </pattern>
        <pattern
          id={`${id}-bd2`}
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(28 28)"
        >
          <circle cx="28" cy="28" r="2.6" fill={zari} opacity=".85" />
        </pattern>
      </defs>
      <rect width={ART_W} height={ART_H} fill={base} />
      <rect width={ART_W} height={ART_H} fill={`url(#${id}-bd)`} />
      <rect width={ART_W} height={ART_H} fill={`url(#${id}-bd2)`} />
      <rect y="440" width={ART_W} height="60" fill={border} />
      <rect y="446" width={ART_W} height="2.5" fill={zari} />
      <rect y="488" width={ART_W} height="3" fill={zari} />
    </>
  );
}

function LeheriyaPattern({ id, base, border, zari }: PatternProps) {
  return (
    <>
      <defs>
        <pattern
          id={`${id}-wave`}
          width="70"
          height="70"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <rect width="70" height="14" fill={base} />
          <rect y="14" width="70" height="14" fill={border} />
          <rect y="28" width="70" height="14" fill={zari} opacity=".92" />
          <rect y="42" width="70" height="14" fill="#fff3d6" opacity=".88" />
          <rect y="56" width="70" height="14" fill={base} />
        </pattern>
      </defs>
      <rect width={ART_W} height={ART_H} fill={base} />
      <rect width={ART_W} height={ART_H} fill={`url(#${id}-wave)`} />
      <rect y="8" width={ART_W} height="2.5" fill="#D9A93F" />
      <rect y="486" width={ART_W} height="3" fill="#D9A93F" />
    </>
  );
}

const PATTERN_MAP: Record<FabricPattern, React.FC<PatternProps>> = {
  lehenga: LehengaPattern,
  velvet: VelvetPattern,
  silk: SilkPattern,
  paithani: PaithaniPattern,
  sherwani: SherwaniPattern,
  bandhani: BandhaniPattern,
  leheriya: LeheriyaPattern,
};

export const FabricArt = memo(function FabricArt({
  pattern = "silk",
  palette = ["#7A1226", "#B5134E", "#D9A93F"],
  className = "",
  title = "Fabric artwork",
}: {
  pattern?: FabricPattern;
  palette?: [string, string, string];
  className?: string;
  title?: string;
}) {
  const uid = `fa${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [base, border = "#B5134E", zari = "#D9A93F"] = palette;
  const PatternComp = PATTERN_MAP[pattern] || SilkPattern;

  return (
    <svg
      viewBox={`0 0 ${ART_W} ${ART_H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".24" />
          <stop offset=".42" stopColor="#fff" stopOpacity="0" />
          <stop offset=".62" stopColor="#fff" stopOpacity=".1" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
        <linearGradient
          id={`${uid}-folds`}
          x1="0"
          y1="0"
          x2=".2"
          y2=".02"
          spreadMethod="repeat"
        >
          <stop offset="0" stopColor="#000" stopOpacity=".2" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".1" />
          <stop offset="1" stopColor="#000" stopOpacity=".2" />
        </linearGradient>
        <radialGradient id={`${uid}-vig`} cx=".5" cy=".45" r=".75">
          <stop offset=".55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".4" />
        </radialGradient>
      </defs>
      <PatternComp id={uid} base={base} border={border} zari={zari} />
      <rect
        width={ART_W}
        height={ART_H}
        fill={`url(#${uid}-folds)`}
        style={{ mixBlendMode: "multiply" }}
      />
      <rect width={ART_W} height={ART_H} fill={`url(#${uid}-sheen)`} />
      <rect width={ART_W} height={ART_H} fill={`url(#${uid}-vig)`} />
    </svg>
  );
});

export function ProductVisual({
  product,
  src,
  className = "",
}: {
  product: Product;
  src?: string | null;
  className?: string;
}) {
  const imageSrc = src || product.image;
  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt={product.name}
        loading="lazy"
        draggable={false}
        className={cn("h-full w-full object-cover", className)}
      />
    );
  }
  return (
    <FabricArt
      pattern={product.art.pattern}
      palette={product.art.palette}
      title={product.name}
      className={cn("h-full w-full", className)}
    />
  );
}

/* ==========================================================================
   Shared Chrome: ScrollProgress, Header, Footer, FloatingActions
   ========================================================================== */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-[linear-gradient(90deg,#d9a93f,#b5134e)]"
    />
  );
}

function BrandLogo({ isSectionPage = false }: { isSectionPage?: boolean }) {
  const { strings } = useSrvLanguage();
  const content = (
    <>
      <span className="grid h-10 w-10 place-items-center rounded-full border border-zari/60 bg-ink/40 font-deva text-lg text-zari-soft">
        श्री
      </span>
      <span className="leading-tight">
        <span className="block font-display text-xl font-semibold tracking-wide text-ivory md:text-2xl">
          {STORE.name}
        </span>
        <span className="hidden text-[10px] uppercase tracking-[.3em] text-white/55 sm:block">
          {strings.brandSubtitle}
        </span>
      </span>
    </>
  );

  if (isSectionPage) {
    return (
      <Link
        to={BASE_PATH}
        className="flex items-center gap-3"
        aria-label={`${STORE.name} — home`}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      href="#top"
      className="flex items-center gap-3"
      aria-label={`${STORE.name} — home`}
    >
      {content}
    </a>
  );
}

const SRV_LANGUAGE_CODES: SrvLanguage[] = ["en", "hi", "mr"];

function LanguageSelector({
  onSelect,
}: {
  onSelect?: () => void;
}) {
  const { language, strings, setLanguage } = useSrvLanguage();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="srv-lang-menu">
      <button
        type="button"
        className="srv-lang-trigger"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>
          {strings.language}: {SRV_LANGUAGE_LABELS[language]}
        </span>
        <span aria-hidden="true" style={{ fontSize: "10px", opacity: 0.75 }}>
          {open ? "▲" : "▼"}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="srv-lang-dropdown"
            role="menu"
            aria-label={strings.selectLanguage}
          >
            {SRV_LANGUAGE_CODES.map((code) => (
              <button
                key={code}
                type="button"
                role="menuitem"
                className={cn(
                  "srv-lang-option",
                  code === language && "is-active"
                )}
                onClick={() => {
                  setLanguage(code);
                  setOpen(false);
                  onSelect?.();
                }}
              >
                <span>{SRV_LANGUAGE_LABELS[code]}</span>
                {code === language && <Icon name="check" size={14} />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Header({ isSectionPage = false }: { isSectionPage?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openVisit } = useModal();
  const { language, strings, setLanguage } = useSrvLanguage();
  const observedSection = useActiveSection(
    isSectionPage ? [] : NAV_LINKS.map((l) => l.id)
  );
  const activeSection = isSectionPage ? "collections" : observedSection;

  const getNavLabel = (id: string, fallback: string) => {
    if (id === "collections") return strings.nav.collections;
    if (id === "story") return strings.nav.story;
    if (id === "reviews") return strings.nav.reviews;
    if (id === "visit") return strings.nav.visit;
    return fallback;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={isSectionPage ? { y: -24, opacity: 0 } : { y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        delay: isSectionPage ? 0 : 1.6,
        duration: isSectionPage ? 0.5 : 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[padding] duration-500",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="mx-auto max-w-7xl px-3 md:px-8">
        <nav
          aria-label="Primary"
          className={cn(
            "flex items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-all duration-500 md:px-6",
            scrolled
              ? "border-white/10 bg-ink/75 shadow-[0_20px_50px_-20px_rgba(0,0,0,.7)]"
              : "border-white/10 bg-white/[0.06]"
          )}
        >
          <BrandLogo isSectionPage={isSectionPage} />
          <ul className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => {
              const linkLabel = getNavLabel(link.id, link.label);
              const linkClass = cn(
                "relative py-1 text-sm tracking-wide transition-colors",
                activeSection === link.id
                  ? "text-zari-soft"
                  : "text-white/75 hover:text-white"
              );
              return (
                <li key={link.id}>
                  {isSectionPage ? (
                    <Link to={`${BASE_PATH}#${link.id}`} className={linkClass}>
                      {linkLabel}
                      {activeSection === link.id && (
                        <motion.span
                          layoutId="navDot"
                          className="absolute -bottom-1 left-0 right-0 h-px bg-zari"
                        />
                      )}
                    </Link>
                  ) : (
                    <a href={`#${link.id}`} className={linkClass}>
                      {linkLabel}
                      {activeSection === link.id && (
                        <motion.span
                          layoutId="navDot"
                          className="absolute -bottom-1 left-0 right-0 h-px bg-zari"
                        />
                      )}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <LanguageSelector />
            </div>
            <div className="hidden md:block">
              <ActionButton size="sm" onClick={() => openVisit("general")}>
                <Icon name="calendar" size={14} /> {strings.nav.bookVisit}
              </ActionButton>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white md:hidden"
              aria-label={
                menuOpen ? strings.nav.closeMenu : strings.nav.openMenu
              }
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? "x" : "menu"} size={18} />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="mt-2 rounded-2xl border border-white/10 bg-ink/90 p-3 backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col">
                {NAV_LINKS.map((link) => {
                  const linkLabel = getNavLabel(link.id, link.label);
                  return (
                    <li key={link.id}>
                      {isSectionPage ? (
                        <Link
                          to={`${BASE_PATH}#${link.id}`}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center justify-between rounded-xl px-4 py-3.5 text-white/85 hover:bg-white/5"
                        >
                          {linkLabel}
                          <Icon
                            name="arrow-right"
                            size={16}
                            className="text-zari"
                          />
                        </Link>
                      ) : (
                        <a
                          href={`#${link.id}`}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center justify-between rounded-xl px-4 py-3.5 text-white/85 hover:bg-white/5"
                        >
                          {linkLabel}
                          <Icon
                            name="arrow-right"
                            size={16}
                            className="text-zari"
                          />
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
              <div
                className="srv-lang-mobile-pills"
                role="group"
                aria-label={strings.selectLanguage}
              >
                {SRV_LANGUAGE_CODES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={code === language}
                    className={cn(
                      "srv-lang-mobile-pill",
                      code === language && "is-active"
                    )}
                    onClick={() => {
                      setLanguage(code);
                      setMenuOpen(false);
                    }}
                  >
                    {SRV_LANGUAGE_LABELS[code]}
                  </button>
                ))}
              </div>
              <ActionButton
                className="mt-2 w-full"
                onClick={() => {
                  setMenuOpen(false);
                  openVisit("general");
                }}
              >
                <Icon name="calendar" size={16} /> {strings.nav.bookStoreVisit}
              </ActionButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

function NewsletterBand() {
  const { strings } = useSrvLanguage();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setState("error");
      return;
    }
    setState("busy");
    await saveLead({ type: "newsletter", email: trimmed });
    setState("done");
  };

  return (
    <div className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#3a0b22,#6b1230_55%,#3a0b22)]">
      <div className="grain absolute inset-0 -z-10" />
      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="animate-rise absolute bottom-[-10px] -z-10 h-1.5 w-1.5 rounded-full bg-zari-soft"
          style={{
            left: `${(i * 37 + 8) % 100}%`,
            animationDelay: `${(i * 0.9) % 8}s`,
            animationDuration: `${9 + (i % 4) * 2}s`,
          }}
        />
      ))}

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:grid-cols-2 md:px-8 md:py-16">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[.3em] text-zari-soft">
            {strings.newsletter.eyebrow}
          </p>
          <h3 className="mt-2 font-display text-4xl font-medium leading-[1.05] text-ivory md:text-5xl">
            {strings.newsletter.title}{" "}
            <em className="italic text-zari-soft">
              {strings.newsletter.accent}
            </em>
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
            {strings.newsletter.description}
          </p>
        </div>

        <div>
          <AnimatePresence mode="wait">
            {state === "done" ? (
              <motion.p
                key="done"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 rounded-2xl border border-zari/40 bg-white/5 px-5 py-4 font-display text-2xl text-ivory"
                role="status"
              >
                <Icon name="sparkles" size={22} className="text-zari" />{" "}
                {strings.newsletter.success}
              </motion.p>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <label className="flex-1">
                  <span className="sr-only">
                    {strings.newsletter.emailSrLabel}
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (state === "error") setState("idle");
                    }}
                    placeholder={strings.newsletter.placeholder}
                    autoComplete="email"
                    aria-invalid={state === "error"}
                    className="w-full rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm text-white outline-none backdrop-blur placeholder:text-white/40 focus:border-zari focus:ring-2 focus:ring-zari/30"
                  />
                </label>
                <ActionButton
                  type="submit"
                  size="lg"
                  disabled={state === "busy"}
                  className="disabled:opacity-60"
                >
                  {strings.newsletter.notifyMe} <Icon name="send" size={16} />
                </ActionButton>
              </motion.form>
            )}
          </AnimatePresence>
          {state === "error" && (
            <p className="mt-2 pl-2 text-xs text-rose-300">
              {strings.newsletter.error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function Footer({ isSectionPage = false }: { isSectionPage?: boolean }) {
  const { strings } = useSrvLanguage();
  const socialLinks: Array<{ name: IconName; href: string; label: string }> = [
    { name: "instagram", href: STORE.socials.instagram, label: "Instagram" },
    { name: "facebook", href: STORE.socials.facebook, label: "Facebook" },
    {
      name: "whatsapp",
      href: `https://wa.me/${STORE.whatsapp}`,
      label: "WhatsApp",
    },
  ];

  const getFooterLinkLabel = (href: string, fallback: string) => {
    if (href === "#collections") return strings.nav.collections;
    if (href === "#story") return strings.nav.story;
    if (href === "#reviews") return strings.nav.reviews;
    if (href === "#visit") return strings.nav.visit;
    return fallback;
  };

  return (
    <footer className="bg-ink text-white/70">
      <NewsletterBand />
      <ZariStrip />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-[1.4fr_.8fr_1fr_1.2fr]">
        <div>
          {isSectionPage ? (
            <Link
              to={BASE_PATH}
              className="flex items-center gap-3"
              aria-label={`${STORE.name} — home`}
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border border-zari/60 font-deva text-xl text-zari-soft">
                श्री
              </span>
              <span className="font-display text-2xl font-semibold text-ivory">
                {STORE.name}
              </span>
            </Link>
          ) : (
            <a
              href="#top"
              className="flex items-center gap-3"
              aria-label={`${STORE.name} — back to top`}
            >
              <span className="grid h-12 w-12 place-items-center rounded-full border border-zari/60 font-deva text-xl text-zari-soft">
                श्री
              </span>
              <span className="font-display text-2xl font-semibold text-ivory">
                {STORE.name}
              </span>
            </a>
          )}
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            {strings.footer.tagline}
          </p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/75 transition hover:-translate-y-1 hover:border-zari hover:bg-zari hover:text-ink"
              >
                <Icon name={item.name} size={18} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[.26em] text-zari-soft">
            {strings.footer.explore}
          </h4>
          <ul className="space-y-3 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                {isSectionPage ? (
                  <Link
                    to={`${BASE_PATH}${link.href}`}
                    className="transition hover:text-zari-soft"
                  >
                    {getFooterLinkLabel(link.href, link.label)}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    className="transition hover:text-zari-soft"
                  >
                    {getFooterLinkLabel(link.href, link.label)}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[.26em] text-zari-soft">
            {strings.footer.sections}
          </h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <Link
                  to={`${BASE_PATH}/collections/${section.id}`}
                  className="transition hover:text-zari-soft"
                >
                  {strings.sections[section.id]?.label ?? section.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[.26em] text-zari-soft">
            {strings.footer.getInTouch}
          </h4>
          <address className="space-y-1 text-sm not-italic">
            {STORE.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-4 space-y-1 text-sm">
            <a
              href={`tel:${STORE.phoneTel}`}
              className="block transition hover:text-zari-soft"
            >
              {STORE.phoneDisplay}
            </a>
            <a
              href={`mailto:${STORE.email}`}
              className="block transition hover:text-zari-soft"
            >
              {STORE.email}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs md:flex-row md:px-8">
          <p>
            © {new Date().getFullYear()} {STORE.name}, {STORE.city}.{" "}
            {strings.footer.allRightsReserved}
          </p>
          <a
            href="https://knectaa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 py-1.5 pl-2 pr-4 transition hover:border-zari/60 hover:bg-white/5"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-zari font-display text-sm font-bold text-ink">
              K
            </span>
            <span>
              {strings.footer.poweredBy}{" "}
              <strong className="font-semibold text-ivory transition group-hover:text-zari-soft">
                Knectaa
              </strong>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions({ delayMs = 2600 }: { delayMs?: number }) {
  const { strings } = useSrvLanguage();
  const [visible, setVisible] = useState(delayMs === 0);
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (delayMs === 0) return;
    const timer = window.setTimeout(() => setVisible(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs]);

  useEffect(() => {
    if (!expanded) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setExpanded(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded]);

  const actions: Array<{
    key: string;
    label: string;
    icon: IconName;
    href?: string;
    onClick?: () => void;
    tone: string;
  }> = [
    {
      key: "fb",
      label: strings.floating.facebook,
      icon: "facebook",
      href: STORE.socials.facebook,
      tone: "bg-[#1877F2] text-white",
    },
    {
      key: "ig",
      label: strings.floating.instagram,
      icon: "instagram",
      href: STORE.socials.instagram,
      tone: "bg-[linear-gradient(45deg,#f58529,#dd2a7b_55%,#8134af)] text-white",
    },
    {
      key: "wa",
      label: strings.floating.whatsapp,
      icon: "whatsapp",
      href: getWhatsAppUrl(
        "Namaste! I would like to know more about your collections."
      ),
      tone: "bg-[#25D366] text-white",
    },
    {
      key: "save-contact",
      label: strings.floating.saveContact,
      icon: "user-plus",
      onClick: downloadStoreContactVCard,
      tone: "bg-peacock text-white",
    },
  ];

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-4 z-[60] flex flex-col items-end gap-3 md:bottom-7 md:right-7"
    >
      <AnimatePresence>
        {expanded &&
          actions.map((item, i) => {
            const content = (
              <>
                <span className="rounded-full bg-ink/90 px-3.5 py-2 text-xs font-medium text-ivory shadow-lg backdrop-blur">
                  {item.label}
                </span>
                <span
                  className={cn(
                    "grid h-12 w-12 place-items-center rounded-full shadow-xl ring-2 ring-white/70",
                    item.tone
                  )}
                >
                  <Icon name={item.icon} size={22} />
                </span>
              </>
            );
            const animProps = {
              initial: { opacity: 0, y: 20, scale: 0.7 },
              animate: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: {
                  delay: (actions.length - 1 - i) * 0.05,
                  type: "spring" as const,
                  stiffness: 420,
                  damping: 24,
                },
              },
              exit: {
                opacity: 0,
                y: 14,
                scale: 0.7,
                transition: { duration: 0.12 },
              },
              className: "flex items-center gap-3",
            };

            return item.href ? (
              <motion.a
                key={item.key}
                href={item.href}
                {...(item.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                onClick={() => setExpanded(false)}
                aria-label={item.label}
                {...animProps}
              >
                {content}
              </motion.a>
            ) : (
              <motion.button
                key={item.key}
                type="button"
                onClick={() => {
                  setExpanded(false);
                  item.onClick?.();
                }}
                aria-label={item.label}
                {...animProps}
              >
                {content}
              </motion.button>
            );
          })}
      </AnimatePresence>

      <motion.button
        type="button"
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 18 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-label={
          expanded
            ? strings.floating.closeQuickActions
            : strings.floating.openQuickActions
        }
        className="relative grid h-16 w-16 place-items-center rounded-full bg-[linear-gradient(135deg,#f1d68b,#d9a93f_55%,#b98a2a)] text-ink shadow-[0_18px_40px_-8px_rgba(217,169,63,.7)] ring-2 ring-white/70"
      >
        {!expanded && (
          <span
            className="absolute inset-0 animate-ping rounded-full bg-zari/40 [animation-duration:2.6s]"
            aria-hidden="true"
          />
        )}
        <motion.span
          animate={{ rotate: expanded ? 135 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative"
        >
          <Icon name={expanded ? "x" : "sparkles"} size={26} strokeWidth={2} />
        </motion.span>
      </motion.button>
    </div>
  );
}

/* ==========================================================================
   Modals & Drawers (exact same QuickViewModal popup across all pages)
   ========================================================================== */

const FOCUSABLE_SELECTOR =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

function ModalShell({
  label,
  onClose,
  isTop = true,
  variant = "dialog",
  className,
  children,
}: {
  label: string;
  onClose: () => void;
  isTop?: boolean;
  variant?: "dialog" | "drawer";
  className?: string;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevActive = document.activeElement as HTMLElement | null;
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      if (prevActive && prevActive.isConnected) {
        prevActive.focus?.({ preventScroll: true });
      }
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const focusables = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    ).filter((el) => el.offsetParent !== null);

    if (!focusables.length) {
      e.preventDefault();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (
      e.shiftKey &&
      (document.activeElement === first ||
        document.activeElement === panelRef.current)
    ) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const isDrawer = variant === "drawer";
  const motionCoords = isDrawer
    ? {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
      }
    : {
        initial: { y: 48, opacity: 0, scale: 0.97 },
        animate: { y: 0, opacity: 1, scale: 1 },
        exit: { y: 32, opacity: 0, scale: 0.98 },
      };

  return (
    <motion.div
      className={cn(
        "fixed inset-0 z-[80] flex",
        isDrawer ? "justify-end" : "items-end justify-center md:items-center md:p-6"
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      inert={!isTop}
      aria-hidden={!isTop || undefined}
      onKeyDown={handleKeyDown}
    >
      <div
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        {...motionCoords}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className={cn(
          "relative flex flex-col overflow-hidden bg-ivory text-ink shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)] outline-none",
          isDrawer
            ? "h-full w-full max-w-2xl rounded-none md:rounded-l-3xl"
            : "max-h-[94svh] w-full max-w-5xl rounded-t-3xl md:max-h-[90svh] md:rounded-3xl",
          className
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-30 grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-ivory/90 text-ink shadow-md backdrop-blur transition hover:bg-ink hover:text-ivory md:right-4 md:top-4"
        >
          <Icon name="x" size={18} />
        </button>
        {children}
      </motion.div>
    </motion.div>
  );
}

function QuickViewModal({
  product,
  onClose,
  isTop,
}: {
  product: Product;
  onClose: () => void;
  isTop: boolean;
}) {
  const { openVisit } = useModal();
  const { strings } = useSrvLanguage();
  const [photoIndex, setPhotoIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const photos = useMemo(
    () =>
      [product.image, ...(product.gallery || [])].filter((s): s is string =>
        Boolean(s)
      ),
    [product]
  );
  const hasPhotos = photos.length > 0;
  const sectionLabel =
    strings.sections[product.category]?.label ?? getSectionLabel(product.category);
  const eyebrowLabel = product.subGroup
    ? `${sectionLabel} · ${
        product.subGroup === "boys"
          ? strings.sectionPage.boysWear
          : strings.sectionPage.girlsWear
      }`
    : sectionLabel;

  const previewProduct = useMemo(() => {
    if (hasPhotos) return product;
    const nextPalette: [string, string, string] = [...product.art.palette];
    nextPalette[0] = product.colors?.[colorIndex] || nextPalette[0];
    return {
      ...product,
      art: { ...product.art, palette: nextPalette },
    };
  }, [product, colorIndex, hasPhotos]);

  return (
    <ModalShell
      label={`Quick view: ${product.name}`}
      onClose={onClose}
      isTop={isTop}
    >
      <div className="grid min-h-0 flex-1 overflow-y-auto overscroll-contain md:grid-cols-[1.05fr_1fr] md:overflow-hidden">
        <div className="relative bg-sand md:min-h-0">
          <div
            className={cn(
              "relative aspect-[4/3.6] overflow-hidden md:aspect-auto md:h-full",
              zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
            )}
            style={{ touchAction: zoomed ? "none" : "pan-y" }}
            onClick={() => setZoomed((prev) => !prev)}
            onPointerMove={(e) => {
              if (!zoomed) return;
              const rect = e.currentTarget.getBoundingClientRect();
              setOrigin({
                x: ((e.clientX - rect.left) / rect.width) * 100,
                y: ((e.clientY - rect.top) / rect.height) * 100,
              });
            }}
            onPointerLeave={() => setOrigin({ x: 50, y: 50 })}
          >
            <div
              className="h-full w-full transition-transform duration-300 ease-out will-change-transform"
              style={{
                transform: zoomed ? "scale(1.9)" : "scale(1)",
                transformOrigin: `${origin.x}% ${origin.y}%`,
              }}
            >
              <ProductVisual
                product={previewProduct}
                src={hasPhotos ? photos[photoIndex] : undefined}
              />
            </div>
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[.2em] text-zari-soft backdrop-blur">
                {product.badge}
              </span>
            )}
            <span className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-ink/70 px-3 py-1.5 text-[11px] text-white/85 backdrop-blur">
              <Icon name="expand" size={13} />{" "}
              {zoomed ? strings.modals.tapToReset : strings.modals.tapToZoom}
            </span>
          </div>

          {photos.length > 1 && (
            <div className="absolute bottom-4 right-4 flex gap-2">
              {photos.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setPhotoIndex(i)}
                  aria-label={`Show photo ${i + 1}`}
                  className={cn(
                    "h-12 w-10 overflow-hidden rounded-md border-2 transition",
                    i === photoIndex
                      ? "border-zari"
                      : "border-white/60 opacity-80"
                  )}
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5 px-6 pt-6 md:overflow-y-auto md:overscroll-contain md:px-9 md:pt-9">
          <div className="pr-10">
            <p className="text-[11px] font-semibold uppercase tracking-[.28em] text-maroon">
              {eyebrowLabel}
            </p>
            <h3 className="mt-2 font-display text-4xl font-medium leading-[1.05] md:text-[2.7rem]">
              {product.name}
            </h3>
          </div>

          <div>
            <p className="font-display text-4xl font-semibold text-rani">
              {formatINR(product.price)}
            </p>
            <p className="mt-1 text-xs text-ink/50">
              {strings.modals.quickViewPriceNote}
            </p>
          </div>

          <p className="flex items-start gap-3 rounded-xl bg-sand/70 px-4 py-3 text-sm text-ink/80">
            <Icon name="gem" size={18} className="mt-0.5 shrink-0 text-maroon" />
            <span>
              <span className="block text-[10px] font-semibold uppercase tracking-[.22em] text-ink/50">
                {strings.modals.fabricAndWork}
              </span>
              {product.fabric}
            </span>
          </p>

          <p className="leading-relaxed text-ink/70">{product.description}</p>

          {product.details?.length > 0 && (
            <ul className="space-y-2 text-sm text-ink/75">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2.5">
                  <Icon
                    name="check"
                    size={16}
                    className="mt-0.5 shrink-0 text-peacock"
                    strokeWidth={2.2}
                  />
                  {detail}
                </li>
              ))}
            </ul>
          )}

          {product.colors?.length > 1 && (
            <div>
              <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[.22em] text-ink/50">
                {hasPhotos
                  ? strings.modals.alsoAvailableIn
                  : strings.modals.colourPreview}
              </p>
              <div className="flex gap-3">
                {product.colors.map((color, i) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setColorIndex(i)}
                    aria-label={`Colour option ${i + 1}`}
                    aria-pressed={colorIndex === i}
                    className={cn(
                      "h-9 w-9 rounded-full border-2 border-ivory shadow-md ring-offset-2 ring-offset-ivory transition",
                      colorIndex === i
                        ? "scale-110 ring-2 ring-zari"
                        : "ring-1 ring-ink/15 hover:scale-105"
                    )}
                    style={{ background: color }}
                  />
                ))}
              </div>
            </div>
          )}

          <a
            href={`tel:${STORE.phoneTel}`}
            className="inline-flex items-center gap-2 self-start text-sm text-ink/60 hover:text-maroon"
          >
            <Icon name="phone" size={15} /> {strings.modals.preferToTalk}{" "}
            {STORE.phoneDisplay}
          </a>

          <div className="sticky bottom-0 z-10 -mx-6 mt-auto grid grid-cols-2 gap-3 border-t border-ink/10 bg-ivory/95 px-6 pb-5 pt-4 backdrop-blur md:-mx-9 md:px-9">
            <ActionButton
              as="a"
              variant="whatsapp"
              size="md"
              href={getWhatsAppUrl(getProductInquiryText(product))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={18} />
              <span className="sm:hidden">{strings.modals.whatsappShort}</span>
              <span className="hidden sm:inline">
                {strings.modals.inquireOnWhatsApp}
              </span>
            </ActionButton>
            <ActionButton
              variant="outline"
              size="md"
              onClick={() => openVisit(product.category)}
            >
              <Icon name="calendar" size={17} />
              <span className="sm:hidden">
                {strings.modals.visitStoreShort}
              </span>
              <span className="hidden sm:inline">
                {strings.modals.viewInStore}
              </span>
            </ActionButton>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

function CatalogueDrawer({
  onClose,
  isTop,
}: {
  onClose: () => void;
  isTop: boolean;
}) {
  const { openQuickView, catalogInitialSection } = useModal();
  const { strings } = useSrvLanguage();
  const [query, setQuery] = useState("");
  const [sectionFilter, setSectionFilter] = useState<"all" | SectionId>(
    catalogInitialSection
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesSection =
        sectionFilter === "all" || p.category === sectionFilter;
      if (!matchesSection) return false;
      if (!q) return true;
      const haystack = `${p.name} ${p.fabric} ${getSectionLabel(
        p.category
      )} ${p.subGroup ?? ""}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query, sectionFilter]);

  return (
    <ModalShell
      label={strings.modals.catalogueLabel}
      onClose={onClose}
      isTop={isTop}
      variant="drawer"
    >
      <div className="border-b border-ink/10 bg-ivory px-6 pb-5 pt-6 md:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[.28em] text-maroon">
          {strings.modals.allSectionsCount}
        </p>
        <h3 className="mt-1 font-display text-4xl font-medium">
          {strings.modals.catalogueTitle}
        </h3>
        <label className="relative mt-5 block">
          <span className="sr-only">{strings.modals.catalogueLabel}</span>
          <Icon
            name="search"
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={strings.modals.searchPlaceholder}
            className="w-full rounded-full border border-ink/15 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-zari focus:ring-2 focus:ring-zari/30"
          />
        </label>
        <div className="no-scrollbar -mx-6 mt-4 flex gap-2 overflow-x-auto px-6 md:-mx-8 md:px-8">
          {[
            { id: "all" as const, label: strings.modals.allFilter },
            ...SECTIONS.map((s) => ({
              id: s.id,
              label: strings.sections[s.id]?.label ?? s.label,
            })),
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSectionFilter(item.id)}
              aria-pressed={sectionFilter === item.id}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition",
                sectionFilter === item.id
                  ? "border-ink bg-ink text-ivory"
                  : "border-ink/15 text-ink/70 hover:border-ink/40"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 md:px-8">
        <p className="mb-4 text-xs text-ink/50" aria-live="polite">
          {filtered.length}{" "}
          {filtered.length === 1
            ? strings.collections.variety
            : strings.collections.varieties}
        </p>

        {filtered.length > 0 ? (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3">
            {filtered.map((product) => (
              <li key={product.id}>
                <button
                  type="button"
                  onClick={() => openQuickView(product)}
                  className="group block w-full text-left"
                >
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-sand shadow-sm transition duration-500 group-hover:-translate-y-1 group-hover:shadow-xl">
                    <ProductVisual
                      product={product}
                      className="transition-transform duration-700 group-hover:scale-110"
                    />
                  </span>
                  <span className="mt-2.5 block text-[10px] font-semibold uppercase tracking-[.2em] text-ink/45">
                    {strings.sections[product.category]?.label ??
                      getSectionLabel(product.category)}
                  </span>
                  <span className="mt-0.5 block font-display text-lg leading-tight">
                    {product.name}
                  </span>
                  <span className="text-sm font-semibold text-rani">
                    {formatINR(product.price)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-16 text-center text-ink/60">
            <p className="font-display text-2xl">
              {strings.modals.noMatchesPrefix} “{query}”.
            </p>
            <p className="mt-2 text-sm">
              {strings.sectionPage.noMatchesHint}
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-ink/10 bg-ivory px-6 py-4 md:px-8">
        <ActionButton
          as="a"
          variant="whatsapp"
          className="w-full"
          href={getWhatsAppUrl(
            "Namaste! I was browsing your catalogue and would like some help choosing."
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="whatsapp" size={18} /> {strings.modals.askStylistWhatsApp}
        </ActionButton>
      </div>
    </ModalShell>
  );
}

const INPUT_BASE =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-zari focus:ring-2 focus:ring-zari/30";

function BookVisitModal({
  preset = "general",
  onClose,
  isTop,
}: {
  preset?: string;
  onClose: () => void;
  isTop: boolean;
}) {
  const { strings } = useSrvLanguage();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: getTodayISO(),
    slot: "Evening" as (typeof VISIT_SLOTS)[number],
    interest: VISIT_INTERESTS.some((item) => item.id === preset)
      ? preset
      : "general",
    note: "",
  });
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleFieldChange =
    (field: "name" | "phone" | "date" | "interest" | "note") =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      const val = e.target.value;
      setForm((prev) => ({ ...prev, [field]: val }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const interestLabel =
    form.interest === "general"
      ? strings.modals.notSureYet
      : strings.sections[form.interest as SectionId]?.label ??
        VISIT_INTERESTS.find((i) => i.id === form.interest)?.label ??
        strings.modals.notSureYet;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Partial<Record<string, string>> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = strings.modals.errName;
    }
    const cleanPhone = normalizeIndianPhone(form.phone);
    if (!cleanPhone) {
      nextErrors.phone = strings.modals.errPhone;
    }
    if (!form.date || form.date < getTodayISO()) {
      nextErrors.date = strings.modals.errDate;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    await saveLead({
      type: "store-visit",
      ...form,
      name: form.name.trim(),
      phone: cleanPhone,
    });
    setSaving(false);
    setSubmitted(true);
  };

  const whatsappConfirmText = [
    `Namaste! I'd like to book a store visit at ${STORE.name}.`,
    `Name: ${form.name.trim()}`,
    `Preferred time: ${formatDateShort(form.date)}, ${form.slot.toLowerCase()}`,
    `Looking for: ${interestLabel}`,
    form.note.trim() && `Note: ${form.note.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <ModalShell
      label={strings.nav.bookStoreVisit}
      onClose={onClose}
      isTop={isTop}
      className="md:max-w-2xl"
    >
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="relative isolate overflow-hidden bg-ink px-7 pb-8 pt-9 text-ivory md:px-10">
          <div className="grain absolute inset-0 -z-10" />
          <div className="absolute -right-10 -top-10 -z-10 h-44 w-44 rounded-full border border-zari/30" />
          <div className="absolute -right-2 -top-2 -z-10 h-24 w-24 rounded-full border border-zari/20" />
          <p className="text-[11px] font-semibold uppercase tracking-[.3em] text-zari-soft">
            {strings.modals.bookAppointmentEyebrow}
          </p>
          <h3 className="mt-2 font-display text-4xl font-medium leading-[1.05] md:text-5xl">
            {strings.modals.bookTitle}{" "}
            <em className="italic text-zari-soft">
              {strings.modals.bookAccent}
            </em>
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
            {strings.modals.bookSubtitle}
          </p>
        </div>

        {submitted ? (
          <div className="px-7 py-10 text-center md:px-10">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-peacock/10 text-peacock">
              <Icon name="check" size={30} strokeWidth={2.2} />
            </span>
            <h4 className="mt-5 font-display text-3xl">
              {strings.modals.oneLastStep} {form.name.trim().split(" ")[0]}!
            </h4>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink/65">
              {strings.modals.confirmWhatsAppHint}{" "}
              <strong>{formatDateShort(form.date)}</strong>,{" "}
              {strings.modals.slots[VISIT_SLOTS.indexOf(form.slot)] ??
                form.slot.toLowerCase()}
              .
            </p>
            <div className="mx-auto mt-7 flex max-w-sm flex-col gap-3">
              <ActionButton
                as="a"
                variant="whatsapp"
                size="lg"
                href={getWhatsAppUrl(whatsappConfirmText)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={19} />{" "}
                {strings.modals.confirmOnWhatsApp}
              </ActionButton>
              <ActionButton variant="outline" onClick={onClose}>
                {strings.modals.done}
              </ActionButton>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid gap-5 px-7 py-8 md:px-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[.16em] text-ink/55">
                  {strings.modals.yourName}
                </span>
                <input
                  className={cn(
                    INPUT_BASE,
                    errors.name ? "border-rani" : "border-ink/15"
                  )}
                  value={form.name}
                  onChange={handleFieldChange("name")}
                  autoComplete="name"
                  placeholder={strings.modals.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <span className="mt-1 block text-xs text-rani">
                    {errors.name}
                  </span>
                )}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[.16em] text-ink/55">
                  {strings.modals.mobileNumber}
                </span>
                <input
                  className={cn(
                    INPUT_BASE,
                    errors.phone ? "border-rani" : "border-ink/15"
                  )}
                  value={form.phone}
                  onChange={handleFieldChange("phone")}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="98765 43210"
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && (
                  <span className="mt-1 block text-xs text-rani">
                    {errors.phone}
                  </span>
                )}
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[.16em] text-ink/55">
                  {strings.modals.preferredDate}
                </span>
                <input
                  className={cn(
                    INPUT_BASE,
                    errors.date ? "border-rani" : "border-ink/15"
                  )}
                  type="date"
                  min={getTodayISO()}
                  value={form.date}
                  onChange={handleFieldChange("date")}
                  aria-invalid={Boolean(errors.date)}
                />
                {errors.date && (
                  <span className="mt-1 block text-xs text-rani">
                    {errors.date}
                  </span>
                )}
              </label>
              <fieldset>
                <legend className="mb-1.5 block text-xs font-semibold uppercase tracking-[.16em] text-ink/55">
                  {strings.modals.timeOfDay}
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {VISIT_SLOTS.map((slot, idx) => (
                    <button
                      key={slot}
                      type="button"
                      aria-pressed={form.slot === slot}
                      onClick={() => setForm((prev) => ({ ...prev, slot }))}
                      className={cn(
                        "rounded-xl border px-2 py-3 text-xs font-medium transition",
                        form.slot === slot
                          ? "border-ink bg-ink text-ivory"
                          : "border-ink/15 bg-white text-ink/70 hover:border-ink/40"
                      )}
                    >
                      {strings.modals.slots[idx] ?? slot}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[.16em] text-ink/55">
                {strings.modals.lookingFor}
              </span>
              <select
                className={cn(INPUT_BASE, "border-ink/15")}
                value={form.interest}
                onChange={handleFieldChange("interest")}
              >
                {VISIT_INTERESTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.id === "general"
                      ? strings.modals.notSureYet
                      : strings.sections[item.id as SectionId]?.label ??
                        item.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[.16em] text-ink/55">
                {strings.modals.anythingElse}{" "}
                <span className="font-normal normal-case tracking-normal text-ink/40">
                  {strings.modals.optional}
                </span>
              </span>
              <textarea
                className={cn(INPUT_BASE, "min-h-[84px] resize-y border-ink/15")}
                value={form.note}
                onChange={handleFieldChange("note")}
                placeholder={strings.modals.notePlaceholder}
              />
            </label>

            <ActionButton
              type="submit"
              size="lg"
              disabled={saving}
              className="w-full disabled:opacity-60"
            >
              {saving ? (
                strings.modals.saving
              ) : (
                <>
                  {strings.modals.requestMyVisit}{" "}
                  <Icon name="arrow-right" size={18} />
                </>
              )}
            </ActionButton>
            <p className="text-center text-xs text-ink/45">
              {PRODUCTS.length}+ {strings.collections.varieties} ·{" "}
              {strings.visit.hoursNote}
            </p>
          </form>
        )}
      </div>
    </ModalShell>
  );
}

export function ModalHost() {
  const { stack, close } = useModal();
  const hasModal = stack.length > 0;

  useEffect(() => {
    if (!hasModal) return;
    const { body } = document;
    const prevOverflow = body.style.overflow;
    const prevPaddingRight = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [hasModal, close]);

  return (
    <AnimatePresence>
      {stack.map((entry, i) => {
        const isTop = i === stack.length - 1;
        if (entry.type === "quickview" && entry.product) {
          return (
            <QuickViewModal
              key={entry.id}
              product={entry.product}
              onClose={close}
              isTop={isTop}
            />
          );
        }
        if (entry.type === "catalog") {
          return (
            <CatalogueDrawer key={entry.id} onClose={close} isTop={isTop} />
          );
        }
        if (entry.type === "visit") {
          return (
            <BookVisitModal
              key={entry.id}
              preset={entry.preset}
              onClose={close}
              isTop={isTop}
            />
          );
        }
        return null;
      })}
    </AnimatePresence>
  );
}
