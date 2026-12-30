import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  BASE_PATH,
  SECTIONS,
  STORE,
  cn,
  formatINR,
  getSectionById,
  getSectionProducts,
  getWhatsAppUrl,
  type CollectionSection,
  type KidsSubGroup,
  type Product,
} from "./data";
import { useModal, usePageHead } from "./hooks";
import { useSrvLanguage } from "./localization";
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
  ProductVisual,
  Reveal,
  ScrollProgress,
  SectionHeading,
  SrvLanguageProvider,
  ZariStrip,
} from "./shared";
import "./shreeRamayan.css";

/* ==========================================================================
   Variety Card (matches main page card UI & QuickView trigger)
   ========================================================================== */

function VarietyCard({
  product,
  index,
  sectionLabel,
}: {
  product: Product;
  index: number;
  sectionLabel: string;
}) {
  const { openQuickView } = useModal();
  const eyebrow = product.subGroup
    ? `${product.subGroup === "boys" ? "Boy's" : "Girl's"} · ${sectionLabel}`
    : sectionLabel;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.97 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index, 11) * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex h-full"
    >
      <button
        type="button"
        onClick={() => openQuickView(product)}
        aria-label={`Quick view: ${product.name}, ${formatINR(product.price)}`}
        className="group flex h-full w-full flex-col text-left outline-none"
      >
        <span className="relative block aspect-[4/5] w-full shrink-0 overflow-hidden rounded-2xl bg-sand shadow-[0_14px_30px_-20px_rgba(26,10,18,.55)] transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_34px_50px_-24px_rgba(107,18,48,.6)] group-focus-visible:-translate-y-2 group-focus-visible:ring-2 group-focus-visible:ring-zari">
          <ProductVisual
            product={product}
            className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.12]"
          />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.18em] text-zari-soft backdrop-blur">
              {product.badge}
            </span>
          )}
          <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-gradient-to-t from-ink/90 via-ink/55 to-transparent px-4 pb-4 pt-12 text-ivory transition-transform duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0">
            <span className="text-xs font-medium uppercase tracking-[.2em]">
              Quick view
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-zari text-ink">
              <Icon name="eye" size={17} />
            </span>
          </span>
        </span>

        <span className="mt-4 flex flex-1 flex-col px-1">
          <span className="block text-[10px] font-semibold uppercase tracking-[.22em] text-ink/45">
            {eyebrow}
          </span>
          <span className="mt-1 block font-display text-[1.65rem] font-medium leading-tight">
            {product.name}
          </span>
          <span className="mt-1 line-clamp-1 text-sm text-ink/55">
            {product.fabric}
          </span>
          <span className="mt-auto block pt-2 font-semibold text-rani">
            {formatINR(product.price)}
          </span>
        </span>
      </button>
    </motion.li>
  );
}

/* ==========================================================================
   Section Hero Banner
   ========================================================================== */

function SectionHero({
  section,
  varietyCount,
}: {
  section: CollectionSection;
  varietyCount: number;
}) {
  const { openVisit } = useModal();
  const { strings } = useSrvLanguage();
  const loc = strings.sections[section.id];
  const label = loc?.label ?? section.label;
  const subtitle = loc?.subtitle ?? section.subtitle;

  return (
    <section className="relative isolate overflow-hidden bg-wine pb-16 pt-32 text-ivory md:pb-24 md:pt-40">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 opacity-25"
      >
        <FabricArt
          pattern={section.art.pattern}
          palette={section.art.palette}
          title=""
          className="h-full w-full"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,rgba(26,10,18,.95)_0%,rgba(58,11,34,.88)_55%,rgba(26,10,18,.78)_100%)]" />
      <div className="grain absolute inset-0 -z-10" />
      <Mandala className="animate-spin-slow absolute -right-40 -top-10 -z-10 h-[560px] w-[560px] text-zari/15" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <Link
              to={`${BASE_PATH}#collections`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-medium tracking-wide text-white/85 backdrop-blur transition hover:border-zari hover:text-zari-soft"
            >
              <Icon name="arrow-left" size={14} />{" "}
              {strings.sectionPage.allCollections}
            </Link>
            <span className="text-[11px] font-semibold uppercase tracking-[.28em] text-zari-soft">
              {strings.sectionPage.sectionWord} {section.number} /{" "}
              {SECTIONS.length}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[length:clamp(2.8rem,7vw,5.4rem)] font-medium leading-[.98] tracking-tight text-ivory"
          >
            {label}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <ActionButton
              size="md"
              onClick={() => openVisit(section.id)}
            >
              <Icon name="calendar" size={16} />{" "}
              {strings.sectionPage.bookVisit}
            </ActionButton>
            <ActionButton
              as="a"
              variant="whatsapp"
              size="md"
              href={getWhatsAppUrl(
                `Namaste! I'd like to see your ${section.label} collection at ${STORE.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={17} />{" "}
              {strings.sectionPage.askOnWhatsApp}
            </ActionButton>
            <span className="inline-flex items-center gap-2 rounded-full border border-zari/40 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold uppercase tracking-[.2em] text-zari-soft">
              <span className="text-zari">✦</span> {varietyCount}{" "}
              {varietyCount === 1
                ? strings.sectionPage.variety
                : strings.sectionPage.varieties}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="hidden justify-end lg:flex"
          aria-hidden="true"
        >
          <div className="relative h-[300px] w-[260px]">
            <div className="absolute -left-6 top-6 h-[240px] w-[190px] overflow-hidden rounded-2xl border border-white/15 opacity-60 shadow-xl">
              <FabricArt
                pattern={section.art.pattern}
                palette={[
                  section.art.palette[1],
                  section.art.palette[0],
                  section.art.palette[2],
                ]}
                className="h-full w-full"
                title=""
              />
            </div>
            <div className="absolute right-0 top-0 h-[280px] w-[220px] rounded-t-[999px] rounded-b-2xl border border-zari/60 p-1.5 shadow-2xl">
              <div className="h-full w-full overflow-hidden rounded-t-[999px] rounded-b-xl">
                <FabricArt
                  pattern={section.art.pattern}
                  palette={section.art.palette}
                  className="h-full w-full"
                  title=""
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <ZariStrip className="absolute inset-x-0 bottom-0" />
    </section>
  );
}

/* ==========================================================================
   Other Sections Navigation Strip
   ========================================================================== */

function OtherSections({ currentId }: { currentId: string }) {
  const { strings } = useSrvLanguage();
  const others = SECTIONS.filter((s) => s.id !== currentId);

  return (
    <section className="relative bg-sand py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow={strings.sectionPage.keepExploring}
          title={strings.sectionPage.otherSectionsTitle}
          accent={strings.sectionPage.otherSectionsAccent}
          subtitle={strings.sectionPage.otherSectionsSubtitle}
        />

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {others.map((sec, idx) => {
            const count = getSectionProducts(sec.id).length;
            const secLabel = strings.sections[sec.id]?.label ?? sec.label;
            return (
              <Reveal key={sec.id} as="li" delay={Math.min(idx, 4) * 0.05}>
                <Link
                  to={`${BASE_PATH}/collections/${sec.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white p-3 shadow-sm transition duration-500 hover:-translate-y-1.5 hover:border-zari/60 hover:shadow-xl"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-sand">
                    <FabricArt
                      pattern={sec.art.pattern}
                      palette={sec.art.palette}
                      title={secLabel}
                      className="h-full w-full transition-transform duration-700 group-hover:scale-110"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-ink/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[.16em] text-zari-soft backdrop-blur">
                      {sec.number}
                    </span>
                  </span>
                  <span className="mt-3 block font-display text-xl font-medium leading-tight text-ink group-hover:text-maroon">
                    {secLabel}
                  </span>
                  <span className="mt-0.5 flex items-center justify-between text-xs text-ink/50">
                    <span>
                      {count}{" "}
                      {count === 1
                        ? strings.collections.variety
                        : strings.collections.varieties}
                    </span>
                    <Icon
                      name="arrow-right"
                      size={13}
                      className="text-zari transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ==========================================================================
   Main Section Page Content (inside ModalProvider)
   ========================================================================== */

function SectionPageContent({ section }: { section: CollectionSection }) {
  const { openCatalog } = useModal();
  const { strings } = useSrvLanguage();
  const secLabel = strings.sections[section.id]?.label ?? section.label;
  const [query, setQuery] = useState("");
  const [subGroup, setSubGroup] = useState<"all" | KidsSubGroup>("all");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [section.id]);

  const allItems = useMemo(() => getSectionProducts(section.id), [section.id]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (section.hasSubGroups && subGroup !== "all" && item.subGroup !== subGroup) {
        return false;
      }
      if (!q) return true;
      return `${item.name} ${item.fabric} ${item.description}`
        .toLowerCase()
        .includes(q);
    });
  }, [allItems, query, subGroup, section.hasSubGroups]);

  const subGroupTabs: Array<{ id: "all" | KidsSubGroup; label: string; count: number }> =
    section.hasSubGroups
      ? [
          {
            id: "all",
            label: strings.sectionPage.allKidsWear,
            count: allItems.length,
          },
          {
            id: "boys",
            label: strings.sectionPage.boysWear,
            count: allItems.filter((i) => i.subGroup === "boys").length,
          },
          {
            id: "girls",
            label: strings.sectionPage.girlsWear,
            count: allItems.filter((i) => i.subGroup === "girls").length,
          },
        ]
      : [];

  return (
    <>
      <ScrollProgress />
      <Header isSectionPage />
      <main>
        <SectionHero section={section} varietyCount={allItems.length} />

        <section className="relative bg-ivory py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-col gap-5 border-b border-ink/10 pb-8 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-4">
                {section.hasSubGroups ? (
                  <div
                    role="group"
                    aria-label="Filter kid's wear"
                    className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
                  >
                    {subGroupTabs.map((tab) => {
                      const active = subGroup === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSubGroup(tab.id)}
                          className={cn(
                            "relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium tracking-wide transition-colors",
                            active
                              ? "border-transparent text-ivory"
                              : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink"
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId="subGroupPill"
                              className="absolute inset-0 rounded-full bg-ink"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }}
                            />
                          )}
                          <span className="relative z-10">
                            {tab.label}{" "}
                            <span
                              className={cn(
                                "ml-1 text-[10px]",
                                active ? "text-zari-soft" : "text-ink/40"
                              )}
                            >
                              {tab.count}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[.28em] text-maroon">
                      {strings.sectionPage.tapAnyVariety}
                    </p>
                    <p className="mt-1 font-display text-2xl text-ink md:text-3xl">
                      {strings.sectionPage.availablePrefix} {secLabel}{" "}
                      {strings.sectionPage.availableSuffix}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center md:w-auto">
                <label className="relative block sm:min-w-[260px]">
                  <span className="sr-only">
                    {strings.sectionPage.searchPrefix} {secLabel}
                  </span>
                  <Icon
                    name="search"
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={`${strings.sectionPage.searchPrefix} ${secLabel}…`}
                    className="w-full rounded-full border border-ink/15 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-zari focus:ring-2 focus:ring-zari/30"
                  />
                </label>
                <span
                  className="shrink-0 pl-2 text-xs text-ink/50"
                  aria-live="polite"
                >
                  {filteredItems.length}{" "}
                  {filteredItems.length === 1
                    ? strings.collections.variety
                    : strings.collections.varieties}
                </span>
              </div>
            </div>

            {filteredItems.length > 0 ? (
              <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((product, index) => (
                    <VarietyCard
                      key={product.id}
                      product={product}
                      index={index}
                      sectionLabel={secLabel}
                    />
                  ))}
                </AnimatePresence>
              </ul>
            ) : (
              <div className="py-20 text-center">
                <p className="font-display text-3xl text-ink">
                  {strings.sectionPage.noMatchesPrefix} “{query}”.
                </p>
                <p className="mt-2 text-sm text-ink/60">
                  {strings.sectionPage.noMatchesHint}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <ActionButton
                    variant="outline"
                    onClick={() => {
                      setQuery("");
                      setSubGroup("all");
                    }}
                  >
                    {strings.sectionPage.clearFilter}
                  </ActionButton>
                  <ActionButton
                    as="a"
                    variant="whatsapp"
                    href={getWhatsAppUrl(
                      `Namaste! I am looking for "${query}" in ${section.label} at ${STORE.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="whatsapp" size={17} />{" "}
                    {strings.sectionPage.askOnWhatsApp}
                  </ActionButton>
                </div>
              </div>
            )}

            <div className="mt-14 flex flex-wrap items-center justify-center gap-3 border-t border-ink/10 pt-10">
              <ActionButton
                variant="dark"
                size="lg"
                onClick={() => openCatalog(section.id)}
              >
                <Icon name="catalog" size={18} />{" "}
                {strings.sectionPage.openFullCatalogue}
              </ActionButton>
              <Link
                to={`${BASE_PATH}#collections`}
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-7 py-3.5 text-[15px] font-medium text-ink transition hover:bg-ink hover:text-ivory"
              >
                <Icon name="arrow-left" size={17} />{" "}
                {strings.sectionPage.backToAllSections}
              </Link>
            </div>
          </div>
        </section>

        <OtherSections currentId={section.id} />
      </main>
      <Footer isSectionPage />
      <FloatingActions delayMs={400} />
      <ModalHost />
    </>
  );
}

/* ==========================================================================
   Not Found Fallback
   ========================================================================== */

function SectionNotFound() {
  const { strings } = useSrvLanguage();
  return (
    <>
      <ScrollProgress />
      <Header isSectionPage />
      <main className="grid min-h-[75svh] place-items-center bg-ivory px-5 pb-20 pt-32 text-center">
        <div className="max-w-lg">
          <p className="text-[11px] font-semibold uppercase tracking-[.32em] text-maroon">
            {strings.sectionPage.notFoundEyebrow}
          </p>
          <h1 className="mt-3 font-display text-5xl font-medium text-ink">
            {strings.sectionPage.notFoundTitle}{" "}
            <em className="italic text-rani">
              {strings.sectionPage.notFoundAccent}
            </em>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink/65">
            {strings.sectionPage.notFoundBody}
          </p>
          <div className="mt-8">
            <Link
              to={`${BASE_PATH}#collections`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-ivory transition hover:bg-wine"
            >
              <Icon name="arrow-left" size={16} />{" "}
              {strings.sectionPage.backToCollections}
            </Link>
          </div>
        </div>
      </main>
      <Footer isSectionPage />
      <ModalHost />
    </>
  );
}

/* ==========================================================================
   Exported Route Component
   ========================================================================== */

export default function CollectionSectionPage() {
  const { slug } = useParams<{ slug: string }>();
  const section = getSectionById(slug);
  usePageHead(
    section
      ? `${section.label} — ${STORE.name}`
      : `Collections — ${STORE.name}`
  );

  return (
    <div className="srv-root">
      <SrvLanguageProvider>
        <ModalProvider>
          {section ? (
            <SectionPageContent key={section.id} section={section} />
          ) : (
            <SectionNotFound />
          )}
        </ModalProvider>
      </SrvLanguageProvider>
    </div>
  );
}
