import { Box, Flex } from "@mantine/core";
import {
  IconBolt,
  IconBrandWhatsapp,
  IconCheck,
  IconChevronDown,
  IconCurrencyRupee,
  IconPoint,
  IconStar,
  IconWifi,
} from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "../../../localization";
import { useCursorFollow } from "../../../hooks/useCursorFollow";
import type { HomeStatDto } from "@gowebnow/shared";

type Props = {
  onStart: () => void;
  stats?: HomeStatDto[];
  whatsappNumber?: string;
};

const defaultStats: HomeStatDto[] = [
  { value: "100+", label: "Dukaanein Judi" },
  { value: "48hrs", label: "Mein setup ready" },
  { value: "4.9★", label: "Average Rating" },
  { value: "5K+", label: "Reviews Generated" },
];

const businessTypes = [
  ["☕", "Café"],
  ["💇", "Salon"],
  ["🛒", "Kirana"],
  ["👗", "Boutique"],
  ["🏋️", "Gym"],
  ["🧖", "Spa"],
  ["🍽️", "Restaurant"],
  ["🔧", "Repair Shop"],
  ["💍", "Jewellery"],
  ["🏨", "Hotel"],
];

const phoneStates = [
  <div className="ps ps-website" key="website">
    <div className="ps-browser-bar">
      <span />
      <span />
      <span />
    </div>
    <div className="ps-hero-mini">
      <strong>Sunita Chaat Corner</strong>
      <small>Order Now · Menu · Reviews</small>
    </div>
    <div className="ps-line" />
    <div className="ps-line short" />
  </div>,
  <div className="ps ps-payment" key="payment">
    <div className="ps-check">
      <IconCheck />
    </div>
    <strong>₹250 Paid</strong>
    <small>via UPI · Knectaa Tap</small>
  </div>,
  <div className="ps ps-review" key="review">
    <div className="ps-stars">★★★★★</div>
    <strong>Rate Your Visit</strong>
    <small>Tap to leave a Google review</small>
  </div>,
  <div className="ps ps-whatsapp" key="whatsapp">
    <div className="ps-chat-bubble">Aapka order ready hai! 🎉</div>
    <small>Auto-sent via Knectaa</small>
  </div>,
];

export default function Hero({ onStart, stats, whatsappNumber }: Props) {
  const [phoneIndex, setPhoneIndex] = useState(0);
  const { strings } = useLanguage();
  const follow = useCursorFollow();
  const displayStats = stats && stats.length > 0 ? stats : defaultStats;
  const waNumber = whatsappNumber || "919225193354";

  useEffect(() => {
    const timer = window.setInterval(
      () => setPhoneIndex((i) => (i + 1) % phoneStates.length),
      3200,
    );
    return () => clearInterval(timer);
  }, []);

  const columns = useMemo(
    () =>
      Array.from({ length: 6 }, (_, c) => {
        const offset = c % businessTypes.length;
        const rotated = businessTypes
          .slice(offset)
          .concat(businessTypes.slice(0, offset));
        return [...rotated, ...rotated];
      }),
    [],
  );

  return (
    <section className="hero" id="home">
      <div className="hero-reel">
        {columns.map((items, c) => (
          <div className="reel-col" key={c}>
            <div
              className="reel-track"
              style={{
                animationDuration: `${16 + c * 3}s`,
                animationName: c % 2 === 0 ? "reelScrollUp" : "reelScrollDown",
              }}
            >
              {items.map(([icon, label], i) => (
                <div className="reel-tile" key={`${c}-${i}`}>
                  <div>{icon}</div>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="hero-scrim" />

      {/* Hero 1st - main Text */}
      <div className="hero-grid">
        <Box ta="left" className="hero-text">
          <Flex
            pos="relative"
            align="center"
            p={8}
            style={{
              border: "1px solid rgba(255,255,255,0.25)", // faint base ring
              borderRadius: 8,
              width: "fit-content",
            }}
          >
            {/* keyframes + reduced-motion rule, scoped by class name */}
            <style>{`
    @keyframes tagOrbit {
      to { transform: translate(-50%, -50%) rotate(360deg); }
    }
    @media (prefers-reduced-motion: reduce) {
      .tag-orbit-light { animation: none !important; }
    }
  `}</style>

            {/* Border-only layer: the mask cuts out the middle, leaving just a 1.5px ring */}
            <span
              aria-hidden
              style={{
                position: "absolute",
                inset: -1,
                borderRadius: 8,
                padding: 1.5,
                overflow: "hidden",
                pointerEvents: "none",
                WebkitMask:
                  "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMaskComposite: "xor",
                mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                maskComposite: "exclude",
              }}
            >
              {/* Rotating comet: transparent tail, marigold body, white head */}
              <span
                className="tag-orbit-light"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: "300%",
                  aspectRatio: "1 / 1",
                  transform: "translate(-50%, -50%)",
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, transparent 240deg, rgba(245,166,35,0.85) 320deg, #ffffff 360deg)",
                  animation: "tagOrbit 3.2s linear infinite",
                }}
              />
            </span>

            <IconPoint
              size={20}
              style={{ marginRight: 6, verticalAlign: "middle" }}
            />
            <span className="tag on-dark">{strings.heroTag}</span>
          </Flex>
          <h1 className="hero-title">
            <span className="line1">{strings.heroLine1}</span>
            <span className="line2">{strings.heroLine2}</span>
          </h1>
          <p className="sub">{strings.heroDescription}</p>
          <div className="hero-ctas">
            <button className="btn btn-primary" onClick={onStart} {...follow}>
              <IconBolt /> {strings.freeDemo}
            </button>
            <a
              href={`https://wa.me/${waNumber}?text=Hi!%20Mujhe%20Knectaa%20ke%20baare%20mein%20jaanna%20hai.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-whatsapp"
              {...follow}
            >
              <IconBrandWhatsapp /> {strings.whatsapp}
            </a>
          </div>
        </Box>

        <div className="hero-stats">
          {displayStats.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <span className="stat-num">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="hero-visual">
          <div className="phone-cluster">
            <div className="phone-mockup">
              <div className="phone-frame">
                <div className="phone-notch" />
                <div className="phone-screen" style={{ opacity: 1 }}>
                  {phoneStates[phoneIndex]}
                </div>
              </div>
              <div className="phone-tap-badge">
                <span className="mini-ripple" />
                <IconWifi />
              </div>
              <div className="phone-dots">
                {phoneStates.map((_, i) => (
                  <span
                    key={i}
                    className={i === phoneIndex ? "active" : ""}
                    onClick={() => setPhoneIndex(i)}
                  />
                ))}
              </div>
            </div>
            <div className="float-chip chip-1">
              <IconCurrencyRupee /> {strings.upiLive}
            </div>
            <div className="float-chip chip-2">
              <IconStar /> {strings.rating}
            </div>
            <div className="float-chip chip-3">
              <IconBrandWhatsapp /> {strings.autoReply}
            </div>
          </div>
        </div>
      </div>

      {/* <div className="hero-stats">
        {[
          ["100+", "Dukaanein Judi"],
          ["48hrs", "Mein setup ready"],
          ["4.9★", "Average Rating"],
          ["5K+", "Reviews Generated"]
        ].map(([num, label]) => (
          <div className="hero-stat" key={label}>
            <span className="stat-num">{num}</span>
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </div> */}

      <a href="#milega" className="scroll-cue" aria-label="Scroll down">
        <IconChevronDown />
      </a>
    </section>
  );
}
