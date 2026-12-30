import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  BASE_PATH,
  GROUP_FILTERS,
  HERO_PANELS,
  PRODUCTS,
  REVIEWS,
  REVIEW_AVATAR_GRADIENTS,
  REVIEW_DURATION_MS,
  SECTIONS,
  STORE,
  STORY,
  cn,
  formatINR,
  formatTime12h,
  getSectionProducts,
  getStoreOpenStatus,
  getWhatsAppUrl,
  type CollectionSection,
  type GroupFilterId,
  type IconName,
} from "./data";
import { useSrvLanguage } from "./localization";
import { useModal, usePageHead } from "./hooks";
import {
  ActionButton,
  FabricArt,
  FloatingActions,
  Footer,
  Header,
  Icon,
  Mandala,
  ModalHost,
  ModalProvider,
  Reveal,
  ScrollProgress,
  SectionHeading,
  SrvLanguageProvider,
  ZariStrip,
} from "./shared";
import "./shreeRamayan.css";
import GoogleReviewIcon from "../../../components/common/GoogleReviewIcon";

/* ==========================================================================
   Intro Overlay
   ========================================================================== */

function IntroOverlay() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="intro-overlay pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-ink"
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative grid h-28 w-28 place-items-center">
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <motion.circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="#d9a93f"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.3, ease: "easeInOut" }}
            />
          </svg>
          <motion.span
            className="font-deva text-4xl text-zari-soft"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            श्री
          </motion.span>
        </div>
        <motion.p
          className="text-[11px] uppercase tracking-[.4em] text-white/60"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          {STORE.name}
        </motion.p>
      </div>
    </div>
  );
}

/* ==========================================================================
   Hero
   ========================================================================== */

const LINE_VARIANTS = {
  hidden: {},
  show: (lineIndex: number) => ({
    transition: {
      staggerChildren: 0.1,
      delayChildren: 2 + lineIndex * 0.45,
    },
  }),
};

const WORD_VARIANTS = {
  hidden: { y: "115%", opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function HeroHeadline() {
  const { strings, language } = useSrvLanguage();
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <h1
      key={language}
      aria-label={strings.hero.headline
        .map((line) => line.words.join(" "))
        .join(" ")}
      className="font-display text-[length:clamp(2.9rem,8.2vw,6.6rem)] font-medium leading-[.95] tracking-tight text-ivory"
    >
      {strings.hero.headline.map((line, lineIndex) => (
        <motion.span
          key={lineIndex}
          aria-hidden="true"
          custom={lineIndex}
          variants={LINE_VARIANTS}
          initial={introDone ? false : "hidden"}
          animate="show"
          className="block"
        >
          {line.words.map((word, wordIndex) => (
            <span
              key={wordIndex}
              className="mr-[.2em] inline-block overflow-hidden pb-[.1em] align-bottom"
            >
              <motion.span
                variants={WORD_VARIANTS}
                className={cn(
                  "inline-block",
                  line.accent && "italic text-zari-soft",
                )}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.span>
      ))}
    </h1>
  );
}

function Hero() {
  const { openVisit } = useModal();
  const { strings } = useSrvLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink md:items-center"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className={cn(
          "absolute inset-0 -z-20 transition-opacity duration-1000",
          videoReady ? "opacity-25" : "opacity-100",
        )}
        aria-hidden="true"
      >
        <div className="flex h-[118%] w-full gap-1 md:gap-2">
          {HERO_PANELS.map((panel, index) => (
            <div
              key={panel.pattern}
              className="animate-sway relative flex-1 overflow-hidden"
              style={{ animationDelay: `${index * -1.2}s` }}
            >
              <FabricArt
                pattern={panel.pattern}
                palette={panel.palette}
                className="h-full w-full"
                title=""
              />
              <span className="fringe absolute inset-x-0 bottom-0 h-14" />
            </div>
          ))}
        </div>
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="animate-rise absolute bottom-[-10px] h-1.5 w-1.5 rounded-full bg-zari-soft"
            style={{
              left: `${(i * 53) % 100}%`,
              animationDelay: `${(i * 0.7) % 9}s`,
              animationDuration: `${8 + (i % 5) * 2}s`,
            }}
          />
        ))}
      </motion.div>

      {STORE.heroVideo && (
        <video
          className={cn(
            "absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-1000",
            videoReady ? "opacity-75" : "opacity-0",
          )}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={STORE.heroPoster || undefined}
          aria-hidden="true"
          onCanPlay={(e) => {
            setVideoReady(true);
            const promise = e.currentTarget.play?.();
            if (promise && typeof promise.catch === "function") {
              promise.catch(() => {});
            }
          }}
        >
          <source src={STORE.heroVideo} type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(26,10,18,.6)_0%,rgba(26,10,18,.3)_38%,rgba(26,10,18,.94)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,rgba(26,10,18,.93)_0%,rgba(26,10,18,.55)_52%,rgba(26,10,18,.12)_100%)]" />
      <div className="grain absolute inset-0 -z-10" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-28 pt-40 md:px-8 md:pb-24">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.9, duration: 0.8 }}
            className="mb-7 flex flex-col gap-2"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="h-px w-10 bg-zari" />
              <span className="font-deva text-lg text-zari-soft">
                {STORE.nameDevanagari}
              </span>
              <span className="text-[11px] uppercase tracking-[.3em] text-white/55">
                · {STORE.city}
              </span>
            </div>
            <p className="flex max-w-xl items-start gap-2 text-xs leading-relaxed tracking-wide text-white/60">
              <Icon
                name="map-pin"
                size={14}
                className="mt-0.5 shrink-0 text-zari"
              />
              <span>{strings.hero.address}</span>
            </p>
          </motion.div>

          <HeroHeadline />

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.9 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
          >
            {strings.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.1, duration: 0.9 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <ActionButton
              as="a"
              href="https://maps.app.goo.gl/EpaFHeCahucAtHju6"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              {strings.hero.googleReview} <GoogleReviewIcon size={20} />
            </ActionButton>
            <ActionButton
              variant="ghost"
              size="lg"
              onClick={() => openVisit("general")}
            >
              <Icon name="calendar" size={18} /> {strings.hero.bookStoreVisit}
            </ActionButton>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.4, duration: 1 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[13px] text-white/60"
          >
            {strings.hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-zari">✦</span> {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>

      <motion.a
        href="#collections"
        aria-label={strings.hero.scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[.35em] text-white/45 md:flex"
      >
        {strings.hero.scroll}
        <span className="relative block h-10 w-px overflow-hidden bg-white/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-zari"
            animate={{ y: ["-100%", "260%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}

/* ==========================================================================
   Marquee
   ========================================================================== */

function Marquee() {
  const { strings } = useSrvLanguage();
  const repeated = [...strings.marqueeItems, ...strings.marqueeItems];
  return (
    <div
      className="relative overflow-hidden border-y border-zari/30 bg-wine py-5"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-2xl italic text-zari-soft/90 md:text-3xl"
          >
            {item}
            <span className="text-zari">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   Highlighted Collections (10 Sections Carousel)
   ========================================================================== */

function SectionCard({
  section,
  index,
}: {
  section: CollectionSection;
  index: number;
}) {
  const { strings } = useSrvLanguage();
  const items = getSectionProducts(section.id);
  const minPrice = items.length ? Math.min(...items.map((p) => p.price)) : 0;
  const loc = strings.sections[section.id];
  const label = loc?.label ?? section.label;
  const blurb = loc?.blurb ?? section.blurb;
  const badge = loc?.badge ?? section.badge;

  return (
    <motion.li
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index, 7) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex shrink-0 basis-[76%] snap-start sm:basis-[46%] md:basis-[32%] xl:basis-[23.6%]"
    >
      <Link
        to={`${BASE_PATH}/collections/${section.id}`}
        draggable={false}
        aria-label={`${label} (${items.length})`}
        className="group flex h-full w-full flex-col text-left outline-none"
      >
        <span className="relative block aspect-[4/5] w-full shrink-0 overflow-hidden rounded-2xl bg-sand shadow-[0_14px_30px_-20px_rgba(26,10,18,.55)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_34px_50px_-24px_rgba(107,18,48,.6)] group-focus-visible:-translate-y-2 group-focus-visible:ring-2 group-focus-visible:ring-zari">
          <FabricArt
            pattern={section.art.pattern}
            palette={section.art.palette}
            title={label}
            className="h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.12]"
          />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.18em] text-zari-soft backdrop-blur">
            <span>{section.number}</span>
            {badge && (
              <>
                <span aria-hidden="true">·</span>
                <span>{badge}</span>
              </>
            )}
          </span>
          <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-gradient-to-t from-ink/90 via-ink/55 to-transparent px-4 pb-4 pt-12 text-ivory transition-transform duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0">
            <span className="text-xs font-medium uppercase tracking-[.2em]">
              {strings.collections.viewVarieties}
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-zari text-ink">
              <Icon name="arrow-right" size={17} />
            </span>
          </span>
        </span>

        <span className="mt-4 flex flex-1 flex-col px-1">
          <span className="block text-[10px] font-semibold uppercase tracking-[.22em] text-ink/45">
            {items.length}{" "}
            {items.length === 1
              ? strings.collections.variety
              : strings.collections.varieties}
          </span>
          <span className="mt-1 block font-display text-[1.65rem] font-medium leading-tight">
            {label}
          </span>
          <span className="mt-1 line-clamp-2 text-sm text-ink/55">{blurb}</span>
          {minPrice > 0 && (
            <span className="mt-auto block pt-2 font-semibold text-rani">
              {strings.collections.starting} {formatINR(minPrice)}
            </span>
          )}
        </span>
      </Link>
    </motion.li>
  );
}

function Collections() {
  const { openCatalog } = useModal();
  const { strings } = useSrvLanguage();
  const [group, setGroup] = useState<GroupFilterId>("all");
  const trackRef = useRef<HTMLUListElement>(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startLeft: 0,
    moved: false,
  });
  const [dragging, setDragging] = useState(false);
  const [scrollState, setScrollState] = useState({
    progress: 0,
    canPrev: false,
    canNext: false,
    overflowing: false,
  });

  const visibleSections =
    group === "all" ? SECTIONS : SECTIONS.filter((s) => s.group === group);
  const currentGroup = GROUP_FILTERS.find((g) => g.id === group);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setScrollState({
      progress: maxScroll > 0 ? el.scrollLeft / maxScroll : 0,
      canPrev: el.scrollLeft > 4,
      canNext: el.scrollLeft < maxScroll - 4,
      overflowing: maxScroll > 4,
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    updateScrollState();
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => ro.disconnect();
  }, [group, updateScrollState]);

  const scrollByPage = (direction: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * el.clientWidth * 0.85,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType === "mouse" && e.button === 0 && trackRef.current) {
      dragRef.current = {
        active: true,
        startX: e.clientX,
        startLeft: trackRef.current.scrollLeft,
        moved: false,
      };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const drag = dragRef.current;
    if (!drag.active || !trackRef.current) return;
    const delta = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(delta) > 6) {
      drag.moved = true;
      setDragging(true);
      trackRef.current.setPointerCapture?.(e.pointerId);
    }
    if (drag.moved) {
      trackRef.current.scrollLeft = drag.startLeft - delta;
    }
  };

  const handlePointerEnd = () => {
    if (dragRef.current.active) {
      dragRef.current.active = false;
      setDragging(false);
    }
  };

  return (
    <section id="collections" className="relative bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow={strings.collections.eyebrow}
          title={strings.collections.title}
          accent={strings.collections.accent}
          subtitle={strings.collections.subtitle}
        />

        <div
          role="group"
          aria-label={strings.collections.title}
          className="no-scrollbar mt-12 flex justify-start gap-2 overflow-x-auto pb-1 md:justify-center"
        >
          {GROUP_FILTERS.map((option) => {
            const isSelected = group === option.id;
            const count =
              option.id === "all"
                ? SECTIONS.length
                : SECTIONS.filter((s) => s.group === option.id).length;

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setGroup(option.id)}
                className={cn(
                  "relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium tracking-wide transition-colors",
                  isSelected
                    ? "border-transparent text-ivory"
                    : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink",
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="collectionPill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {strings.groups[option.id]?.label ?? option.label}{" "}
                  <span
                    className={cn(
                      "ml-1 text-[10px]",
                      isSelected ? "text-zari-soft" : "text-ink/40",
                    )}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-7 min-h-[3.5rem] text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={group}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mx-auto max-w-xl font-display text-xl italic text-ink/60 md:text-2xl"
            >
              {strings.groups[group]?.blurb ?? currentGroup?.blurb}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div
        role="region"
        aria-label="Collection sections carousel"
        className="relative mx-auto mt-6 max-w-7xl"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-ivory to-transparent md:w-8"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-ivory to-transparent md:w-8"
        />
        <ul
          ref={trackRef}
          data-carousel-track
          role="list"
          onScroll={updateScrollState}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onClickCapture={(e) => {
            if (dragRef.current.moved) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          className={cn(
            "no-scrollbar -my-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-5 px-5 py-8 md:scroll-pl-8 md:px-8",
            dragging ? "cursor-grabbing select-none snap-none" : "cursor-grab",
          )}
        >
          {visibleSections.map((section, index) => (
            <SectionCard
              key={`${group}-${section.id}`}
              section={section}
              index={index}
            />
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-6 max-w-7xl px-5 md:px-8">
        {scrollState.overflowing && (
          <div className="flex items-center gap-6">
            <div
              className="h-[2px] flex-1 overflow-hidden rounded-full bg-ink/10"
              aria-hidden="true"
            >
              <div
                className="h-full origin-left rounded-full bg-[linear-gradient(90deg,#d9a93f,#b5134e)] transition-transform duration-200"
                style={{
                  transform: `scaleX(${Math.max(0.12, scrollState.progress)})`,
                }}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollByPage(-1)}
                disabled={!scrollState.canPrev}
                aria-label={strings.collections.previousSections}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
              >
                <Icon name="arrow-left" size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollByPage(1)}
                disabled={!scrollState.canNext}
                aria-label={strings.collections.nextSections}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
              >
                <Icon name="arrow-right" size={18} />
              </button>
            </div>
          </div>
        )}

        <div className="mt-10 text-center">
          <ActionButton
            variant="dark"
            size="lg"
            onClick={() => openCatalog("all")}
          >
            <Icon name="catalog" size={18} />{" "}
            {strings.collections.browseCataloguePrefix} ({PRODUCTS.length}{" "}
            {strings.collections.varieties})
          </ActionButton>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   Story
   ========================================================================== */

function Story() {
  const { openVisit } = useModal();
  const { strings } = useSrvLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const archY = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const cardY = useTransform(scrollYProgress, [0, 1], [-30, 90]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-wine py-24 text-ivory md:py-36"
    >
      <ZariStrip className="absolute inset-x-0 top-0" />
      <div className="grain absolute inset-0 -z-10" />
      <Mandala className="animate-spin-slow absolute -left-40 top-10 -z-10 h-[560px] w-[560px] text-zari/15" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[-3rem] -z-10 select-none font-deva text-[22rem] leading-none text-white/[0.03]"
      >
        श्री
      </span>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <div>
          <Reveal>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-10 bg-zari" />
              <span className="text-[11px] font-semibold uppercase tracking-[.32em] text-zari-soft">
                {strings.story.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-[length:clamp(2.6rem,6vw,4.6rem)] font-medium leading-[1.02] tracking-tight">
              {strings.story.title[0]}{" "}
              <em className="font-normal italic text-zari-soft">
                {strings.story.title[1]}
              </em>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <p className="font-display text-2xl leading-snug text-white/90 md:text-[1.7rem]">
              {strings.story.intro}
            </p>
          </Reveal>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-white/65">
            {strings.story.paragraphs.map((text, i) => (
              <Reveal key={i} delay={0.15 + i * 0.08}>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {STORY.pillars.map((pillar, i) => {
              const locPillar = strings.story.pillars[i] ?? pillar;
              return (
                <Reveal
                  key={pillar.title}
                  as="li"
                  delay={0.1 + i * 0.1}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition duration-500 hover:-translate-y-1.5 hover:border-zari/50 hover:bg-white/[0.08]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-zari/40 text-zari-soft transition group-hover:bg-zari group-hover:text-ink">
                    <Icon name={pillar.icon} size={20} />
                  </span>
                  <h3 className="mt-4 font-display text-xl">
                    {locPillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                    {locPillar.text}
                  </p>
                </Reveal>
              );
            })}
          </ul>

          <Reveal delay={0.2} className="mt-10">
            <ActionButton size="lg" onClick={() => openVisit("general")}>
              <Icon name="calendar" size={18} /> {strings.story.cta}
            </ActionButton>
          </Reveal>
        </div>

        <div
          className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none"
          aria-hidden="true"
        >
          <motion.div
            style={{ y: archY }}
            className="absolute right-0 top-0 h-[74%] w-[60%] rounded-t-[999px] rounded-b-2xl border border-zari/50 p-1.5"
          >
            <div className="h-full w-full overflow-hidden rounded-t-[999px] rounded-b-xl">
              <FabricArt
                pattern="paithani"
                palette={["#0F6B73", "#B5134E", "#D9A93F"]}
                className="h-full w-full"
                title=""
              />
            </div>
          </motion.div>

          <motion.div
            style={{ y: cardY }}
            className="absolute left-0 top-[20%] h-[38%] w-[40%] overflow-hidden rounded-2xl border border-white/15 shadow-2xl"
          >
            <FabricArt
              pattern="lehenga"
              palette={["#7A1226", "#B5134E", "#D9A93F"]}
              className="h-full w-full"
              title=""
            />
          </motion.div>

          <motion.div
            style={{ rotate: badgeRotate }}
            className="absolute left-[14%] top-[2%] aspect-square w-[22%] overflow-hidden rounded-full border-2 border-zari/70 shadow-xl"
          >
            <FabricArt
              pattern="bandhani"
              palette={["#B5134E", "#F6B73C", "#FFF3D6"]}
              className="h-full w-full"
              title=""
            />
          </motion.div>

          <div className="absolute inset-x-[4%] bottom-0 rounded-2xl border border-white/15 bg-ink/70 p-6 shadow-2xl backdrop-blur-md">
            <span className="font-display text-5xl leading-none text-zari">
              “
            </span>
            <p className="-mt-2 font-display text-xl italic leading-snug text-ivory md:text-2xl">
              {strings.story.quoteText}
            </p>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[.26em] text-zari-soft">
              — {strings.story.quoteBy}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   Reviews
   ========================================================================== */

const REVIEW_SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction * 70,
    opacity: 0,
    scale: 0.98,
  }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (direction: number) => ({
    x: direction * -70,
    opacity: 0,
    scale: 0.98,
  }),
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-1 text-zari"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.3, rotate: -40 }}
          animate={{ opacity: i < rating ? 1 : 0.25, scale: 1, rotate: 0 }}
          transition={{
            delay: 0.15 + i * 0.07,
            type: "spring",
            stiffness: 400,
            damping: 14,
          }}
        >
          <Icon name="star" size={20} filled strokeWidth={1} />
        </motion.span>
      ))}
    </div>
  );
}

function Reviews() {
  const { strings } = useSrvLanguage();
  const total = REVIEWS.length;
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  const step = useCallback(
    (delta: number) =>
      setSlide(([current]) => [(current + delta + total) % total, delta]),
    [total],
  );

  const goTo = (nextIndex: number) =>
    setSlide(([current]) => [nextIndex, nextIndex > current ? 1 : -1]);

  useEffect(() => {
    if (paused || reducedMotion || total < 2) return;
    const timer = window.setTimeout(() => step(1), REVIEW_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, reducedMotion, total, step]);

  const current = REVIEWS[index];
  const locReview =
    strings.reviews.items.find((r) => r.id === current.id) ?? current;

  return (
    <section
      id="reviews"
      className="relative isolate overflow-hidden bg-sand py-24 md:py-32"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 -z-10 -translate-x-1/2 select-none font-display text-[26rem] leading-none text-zari/15"
      >
        “
      </span>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow={strings.reviews.eyebrow}
          title={strings.reviews.title}
          accent={strings.reviews.accent}
          subtitle={strings.reviews.subtitle}
        />

        <div
          className="mx-auto mt-14 max-w-4xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-zari/30 bg-white shadow-[0_40px_80px_-40px_rgba(107,18,48,.45)]">
            <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#d9a93f,#b5134e,#d9a93f)]" />
            <div
              aria-live={paused ? "polite" : "off"}
              className="relative min-h-[22rem] md:min-h-[19rem]"
            >
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.figure
                  key={current.id}
                  custom={direction}
                  variants={REVIEW_SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col gap-6 p-7 md:p-12"
                >
                  <StarRating rating={current.rating} />
                  <blockquote className="font-display text-[1.7rem] italic leading-[1.3] text-ink md:text-[2.15rem]">
                    “{locReview.text}”
                  </blockquote>
                  <figcaption className="mt-auto flex flex-wrap items-center gap-4">
                    <span
                      className={cn(
                        "grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br font-display text-xl text-white",
                        REVIEW_AVATAR_GRADIENTS[
                          index % REVIEW_AVATAR_GRADIENTS.length
                        ],
                      )}
                    >
                      {locReview.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-semibold">
                        {locReview.name}
                      </span>
                      <span className="block text-sm text-ink/55">
                        {locReview.occasion} · {locReview.place}
                      </span>
                    </span>
                    {current.sample && (
                      <span className="ml-auto rounded-full border border-ink/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.18em] text-ink/45">
                        {strings.reviews.sampleReview}
                      </span>
                    )}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
            <div className="h-[3px] bg-ink/5" aria-hidden="true">
              <motion.div
                key={`${index}-${paused}`}
                className="h-full origin-left bg-zari"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: paused || reducedMotion ? 0 : 1 }}
                transition={{
                  duration:
                    paused || reducedMotion ? 0 : REVIEW_DURATION_MS / 1000,
                  ease: "linear",
                }}
              />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <div
              className="flex gap-2"
              role="group"
              aria-label={strings.reviews.chooseReview}
            >
              {REVIEWS.map((review, i) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${i + 1} / ${total}`}
                  aria-current={i === index}
                  className="group grid h-8 place-items-center"
                >
                  <span
                    className={cn(
                      "block h-2 rounded-full transition-all duration-500",
                      i === index
                        ? "w-9 bg-rani"
                        : "w-2 bg-ink/20 group-hover:bg-ink/40",
                    )}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={strings.reviews.previousReview}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-ivory"
              >
                <Icon name="arrow-left" size={18} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={strings.reviews.nextReview}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-ivory"
              >
                <Icon name="arrow-right" size={18} />
              </button>
            </div>
          </div>

          <p className="mt-10 text-center">
            <a
              href={STORE.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-maroon/40 pb-1 text-sm font-medium text-maroon transition hover:border-maroon"
            >
              {strings.reviews.readAllReviews}{" "}
              <Icon name="arrow-up-right" size={15} />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   Visit
   ========================================================================== */

function InfoRow({
  icon,
  title,
  children,
}: {
  icon: IconName;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4 py-5 first:pt-0 last:pb-0">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand text-maroon">
        <Icon name={icon} size={19} />
      </span>
      <div className="min-w-0 text-sm leading-relaxed text-ink/70">
        <h3 className="mb-0.5 text-[11px] font-semibold uppercase tracking-[.22em] text-ink/45">
          {title}
        </h3>
        {children}
      </div>
    </li>
  );
}

function Visit() {
  const { openVisit } = useModal();
  const { strings } = useSrvLanguage();
  const [status, setStatus] = useState(() => getStoreOpenStatus());

  useEffect(() => {
    const interval = window.setInterval(
      () => setStatus(getStoreOpenStatus()),
      60000,
    );
    return () => window.clearInterval(interval);
  }, []);

  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    STORE.mapQuery,
  )}&output=embed`;

  const todayEntry = STORE.hours.find((h) => h.days.includes(status.day));
  const localizedStatusLabel = !todayEntry
    ? strings.visit.closedToday
    : status.open
      ? `${strings.visit.openNowPrefix} ${formatTime12h(todayEntry.close)}`
      : status.label.startsWith("Opens today")
        ? `${strings.visit.opensTodayPrefix} ${formatTime12h(todayEntry.open)}`
        : strings.visit.closedForToday;

  return (
    <section id="visit" className="relative bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow={strings.visit.eyebrow}
          title={strings.visit.title}
          accent={strings.visit.accent}
          subtitle={strings.visit.subtitle}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[.92fr_1.08fr]">
          <Reveal className="flex flex-col gap-6">
            <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-[0_30px_60px_-40px_rgba(26,10,18,.4)] md:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-6">
                <h3 className="font-display text-3xl">
                  {strings.visit.storeHours}
                </h3>
                <span
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold",
                    status.open
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-700",
                  )}
                  role="status"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    {status.open && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                    )}
                    <span
                      className={cn(
                        "relative inline-flex h-2.5 w-2.5 rounded-full",
                        status.open ? "bg-emerald-500" : "bg-rose-500",
                      )}
                    />
                  </span>
                  {localizedStatusLabel}
                </span>
              </div>

              <ul className="mb-2 space-y-2">
                {STORE.hours.map((entry, idx) => {
                  const isToday = entry.days.includes(status.day);
                  return (
                    <li
                      key={entry.label}
                      className={cn(
                        "flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-sm",
                        isToday
                          ? "bg-ink text-ivory"
                          : "bg-sand/60 text-ink/75",
                      )}
                    >
                      <span className="flex items-center gap-2">
                        {strings.visit.hoursLabels[idx] ?? entry.label}
                        {isToday && (
                          <span className="rounded-full bg-zari px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-ink">
                            {strings.visit.today}
                          </span>
                        )}
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatTime12h(entry.open)} –{" "}
                        {formatTime12h(entry.close)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {strings.visit.hoursNote && (
                <p className="mt-3 text-xs text-ink/50">
                  {strings.visit.hoursNote}
                </p>
              )}

              <ul className="mt-7 divide-y divide-ink/10 border-t border-ink/10 pt-7">
                <InfoRow icon="map-pin" title={strings.visit.addressLabel}>
                  {STORE.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </InfoRow>
                <InfoRow icon="car" title={strings.visit.parkingLabel}>
                  {strings.visit.parkingText}
                </InfoRow>
                <InfoRow
                  icon="accessibility"
                  title={strings.visit.accessibilityLabel}
                >
                  {strings.visit.accessibilityText}
                </InfoRow>
                <InfoRow icon="phone" title={strings.visit.contactLabel}>
                  <a
                    href={`tel:${STORE.phoneTel}`}
                    className="block font-medium text-ink hover:text-maroon"
                  >
                    {STORE.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${STORE.email}`}
                    className="block hover:text-maroon"
                  >
                    {STORE.email}
                  </a>
                </InfoRow>
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <ActionButton
                as="a"
                href={STORE.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
              >
                <Icon name="map-pin" size={18} /> {strings.visit.getDirections}
              </ActionButton>
              <ActionButton
                variant="dark"
                size="lg"
                onClick={() => openVisit("general")}
              >
                <Icon name="calendar" size={18} />{" "}
                {strings.visit.bookStoreVisit}
              </ActionButton>
              <ActionButton
                as="a"
                variant="whatsapp"
                href={getWhatsAppUrl(
                  "Namaste! I would like to visit your store. Could you share the best time to come?",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={18} /> {strings.visit.whatsappUs}
              </ActionButton>
              <ActionButton
                as="a"
                variant="outline"
                href={STORE.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="star" size={16} /> {strings.visit.googleReviews}
              </ActionButton>
            </div>
          </Reveal>

          <Reveal
            delay={0.12}
            className="relative min-h-[420px] overflow-hidden rounded-3xl border-4 border-white bg-sand shadow-[0_40px_80px_-40px_rgba(26,10,18,.55)] ring-1 ring-zari/50 lg:min-h-full"
          >
            <iframe
              title={`Map showing ${STORE.name} in ${STORE.city}`}
              src={mapEmbedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
            <a
              href={STORE.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink/90 px-4 py-2.5 text-xs font-medium text-ivory shadow-lg backdrop-blur transition hover:bg-wine"
            >
              <Icon name="arrow-up-right" size={14} />{" "}
              {strings.visit.openGoogleMaps}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   Offer Zone (Coming Soon)
   ========================================================================== */

function OfferZone() {
  const { strings } = useSrvLanguage();
  return (
    <section id="offers" className="srv-offer-zone">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow={strings.offers.eyebrow}
          title={strings.offers.title}
          accent={strings.offers.accent}
          subtitle={strings.offers.subtitle}
        />

        <Reveal className="mt-12">
          <div className="srv-offer-card">
            <div className="grain absolute inset-0 -z-10" />
            <Mandala className="animate-spin-slow absolute -right-40 -top-10 -z-10 h-[560px] w-[560px] text-zari/15" />
            <ZariStrip className="absolute inset-x-0 top-0" />

            <div className="relative z-10 mx-auto max-w-3xl pt-4">
              <span className="srv-offer-emoji-big" aria-hidden="true">
                🎁
              </span>

              <div className="mt-5">
                <span className="srv-offer-pill">
                  <span aria-hidden="true">✦</span> {strings.offers.comingSoon}{" "}
                  <span aria-hidden="true">✦</span>
                </span>
              </div>

              <h3 className="shimmer-text mt-5 font-display text-[length:clamp(2.4rem,6vw,4.4rem)] font-medium leading-[1.05] tracking-tight">
                {strings.offers.heading}
              </h3>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
                {strings.offers.body}
              </p>

              <div className="srv-offer-teasers">
                {strings.offers.teasers.map((item) => (
                  <div key={item.title} className="srv-offer-teaser">
                    <span
                      className="text-2xl"
                      role="img"
                      aria-hidden="true"
                    >
                      {item.emoji}
                    </span>
                    <p className="mt-2 font-display text-xl font-medium text-zari-soft">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/65">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <ActionButton
                  as="a"
                  variant="whatsapp"
                  size="lg"
                  href={getWhatsAppUrl(
                    "Namaste! Please notify me when new offers go live at Shree Ramayan Vastralaya."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={18} /> {strings.offers.getAlerts}
                </ActionButton>
                <ActionButton as="a" href="#collections" variant="ghost" size="lg">
                  {strings.offers.exploreCollections}{" "}
                  <Icon name="arrow-right" size={18} />
                </ActionButton>
              </div>
            </div>

            <ZariStrip className="absolute inset-x-0 bottom-0" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ==========================================================================
   Floating Cloud Quick-Access Button (redirects to #offers)
   ========================================================================== */

function OfferCloudButton({ delayMs = 2400 }: { delayMs?: number }) {
  const { strings } = useSrvLanguage();
  const [visible, setVisible] = useState(delayMs === 0);

  useEffect(() => {
    if (delayMs === 0) return;
    const timer = window.setTimeout(() => setVisible(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs]);

  const handleClick = () => {
    document.getElementById("offers")?.scrollIntoView({ behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.7 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 18 }}
      className="srv-offer-cloud-wrap"
    >
      <motion.button
        type="button"
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        onClick={handleClick}
        aria-label={strings.offers.cloudAriaLabel}
        className="srv-offer-cloud"
      >
        <span className="srv-offer-cloud-sparkle" aria-hidden="true">
          ✨
        </span>
        <span className="srv-offer-cloud-emoji" aria-hidden="true">
          🎁
        </span>
        <span className="srv-offer-cloud-text">
          <span className="srv-offer-cloud-title">
            {strings.offers.cloudTitle}
          </span>
          <span className="srv-offer-cloud-sub">
            {strings.offers.cloudSub}
          </span>
        </span>
      </motion.button>
    </motion.div>
  );
}

/* ==========================================================================
   Main Page Export
   ========================================================================== */

function ShreeRamayanContent() {
  const { strings } = useSrvLanguage();
  return (
    <ModalProvider>
      <a
        href="#collections"
        className="sr-only z-[110] rounded-full bg-zari px-5 py-3 text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {strings.skipToCollections}
      </a>
      <IntroOverlay />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <Story />
        <Reviews />
        <Visit />
        <OfferZone />
      </main>
      <Footer />
      <OfferCloudButton />
      <FloatingActions />
      <ModalHost />
    </ModalProvider>
  );
}

export default function ShreeRamayan() {
  usePageHead();
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <div className="srv-root">
      <SrvLanguageProvider>
        <ShreeRamayanContent />
      </SrvLanguageProvider>
    </div>
  );
}
