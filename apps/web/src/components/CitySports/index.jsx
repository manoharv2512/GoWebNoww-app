import { useState, useEffect, useRef, useCallback } from "react";

import sports1 from "../../assets/common/googleReview.png"
import clothing1 from "../../assets/citySports/clothing.jpg"

// cricket kit
import cricketKit1 from "../../assets/citySports/cricketBat.jpg"
import cricketKit2 from "../../assets/citySports/cricetKit2.jpg"
// shoe kit
import shoeKit1 from "../../assets/citySports/shoe1.jpg"
import shoeKit2 from "../../assets/citySports/shoe2.jpg"
// yoga kit
import yoga1 from "../../assets/citySports/yogaKit1.jpg"
// swimming kit
import swimming1 from "../../assets/citySports/swimmingKit1.jpg"
// sport clothing
import sportsClothing1 from "../../assets/citySports/sportClothing1.jpg"
import sportsClothing2 from "../../assets/citySports/sportClothing2.jpg"
// skating kit
import skating1 from "../../assets/citySports/skatingKit1.jpg"
// carom kit
import carom1 from "../../assets/citySports/carromboard1.jpg"
// football kit
import footballKit1 from "../../assets/citySports/footballKit1.jpg"
import footballKit2 from "../../assets/citySports/footballKit2.jpg"
// badminton kit
import badmintonKit1 from "../../assets/citySports/badmintonKit1.jpg"
import badmintonKit2 from "../../assets/citySports/badmintonKit2.jpg"

/* ===== EDIT THESE: the shop owner's real details ===== */
const CONFIG = {
  phone: "+91 8080273231",
  whatsappNumber: "918080273231",
  instagram:
    "https://www.instagram.com/city_ports1?utm_source=qr&obrf=MW9xcjY4ejZ6Z3pxMQ==",
  igHandle: "@citysports",
  reviewLink: "https://share.google/hAjCe2rqauAFnnOLS",
  mapsLink: "https://share.google/b6Wc9UML1eN3O3PUo",
  communityLink: "https://chat.whatsapp.com/DGMcNW7VJZg3mgGynXIo9q",
  address: "City Sports, add your shop address here",
  hours: "Every day, 10:00 AM to 9:00 PM",
};

const LINKS = {
  wa:
    "https://wa.me/" +
    CONFIG.whatsappNumber +
    "?text=" +
    encodeURIComponent(
      "Hi City Sports, I would like to know more about your products.",
    ),
  instagram: CONFIG.instagram,
  review: CONFIG.reviewLink,
  maps: CONFIG.mapsLink,
  community: CONFIG.communityLink,
};

/* Category icons: inner SVG markup, rendered via dangerouslySetInnerHTML (static, trusted) */
const ICONS = {
  clothing:
    '<path d="M20 10 8 18l5 10 6-3v29h26V25l6 3 5-10-12-8c-2 5-22 5-24 0Z"/>',
  shoes:
    '<path d="M6 42c0-10 6-14 10-21l8 4c4 4 12 4 16 2 6 4 18 6 18 16v3H6v-4Z"/><path d="M6 49h52M26 25l3 5M33 27l3 5"/>',
  cricket:
    '<g transform="rotate(40 32 32)"><rect x="26" y="2" width="12" height="36" rx="3"/><rect x="30" y="38" width="4" height="16" rx="1"/></g><circle cx="48" cy="50" r="8"/><path d="M42 47c4 1 8 1 12 0"/>',
  badminton:
    '<ellipse cx="25" cy="25" rx="14" ry="19" transform="rotate(-35 25 25)"/><path d="m35 39 16 17M15 14l20 22"/><path d="M46 8l10 10-4 3-9-9ZM44 6l-3 3"/>',
  swimming:
    '<circle cx="20" cy="32" r="11"/><circle cx="44" cy="32" r="11"/><path d="M31 31h2M9 29c-6-1-6 9 0 8M55 29c6-1 6 9 0 8"/>',
  football:
    '<circle cx="32" cy="32" r="25"/><path d="m32 21 10 7-4 12H26l-4-12Z"/><path d="M32 21V8M42 28l13-4M38 40l8 11M26 40l-8 11M22 28 9 24"/>',
  carom:
    '<rect x="8" y="8" width="48" height="48" rx="5"/><rect x="17" y="17" width="30" height="30" rx="2"/><circle cx="12.5" cy="12.5" r="3"/><circle cx="51.5" cy="12.5" r="3"/><circle cx="12.5" cy="51.5" r="3"/><circle cx="51.5" cy="51.5" r="3"/><circle cx="32" cy="32" r="6"/><circle cx="32" cy="32" r="1.5"/>',
  skating:
    '<path d="M14 8h14v20h22c4 0 6 4 6 8v6H14Z"/><path d="M12 56h46"/><circle cx="20" cy="50" r="3.5"/><circle cx="30" cy="50" r="3.5"/><circle cx="40" cy="50" r="3.5"/><circle cx="50" cy="50" r="3.5"/>',
  yoga: '<path d="M16 20h40v24H16"/><circle cx="16" cy="32" r="12"/><circle cx="16" cy="32" r="5"/><path d="M22 26h28M22 38h28" opacity=".5"/>',
  more: '<circle cx="14" cy="32" r="4"/><circle cx="32" cy="32" r="4"/><circle cx="50" cy="32" r="4"/>',
};

const CATS = [
  {
    k: "clothing",
    imgs: [clothing1, sports1],
    t: "Sports clothing",
    d: "Jerseys, tees, track pants, shorts and team wear.",
  },
  {
    k: "shoes",
    img: sports1,
    t: "Shoes",
    d: "Running, training, cricket, badminton and football footwear.",
  },
  {
    k: "cricket",
    img: "",
    t: "Cricket kit",
    d: "Bats, balls, pads, gloves, helmets, guards and kit bags.",
  },
  {
    k: "badminton",
    img: "",
    t: "Badminton kit",
    d: "Rackets, shuttlecocks, strings, grips, nets and bags.",
  },
  {
    k: "swimming",
    img: "",
    t: "Swimming kit",
    d: "Costumes, goggles, caps, ear plugs and swim bags.",
  },
  {
    k: "football",
    img: "",
    t: "Football kit",
    d: "Footballs, boots, shin guards, gloves and goal nets.",
  },
  {
    k: "carom",
    img: "",
    t: "Carom board",
    d: "Boards, coins, strikers and carom powder.",
  },
  {
    k: "skating",
    img: "",
    t: "Skating",
    d: "Skates, helmets, knee and elbow guards.",
  },
  {
    k: "yoga",
    img: "",
    t: "Yoga kit",
    d: "Mats, blocks, straps, bands and bags.",
  },
  {
    k: "more",
    img: "",
    t: "And much more",
    d: "Fitness gear, gym accessories, bottles and more. Just ask.",
  },
];

/* To use real photos, add  img: "https://..."  to any item below. */
const ITEMS = [
  {
    cat: "cricket",
    name: "Cricket bats",
    img: cricketKit1,
    desc: "Bats for tennis ball and leather ball, in sizes for juniors and adults.",
  },
  {
    cat: "cricket",
    name: "Pads, gloves and helmets",
    img: cricketKit2,
    desc: "Protective gear for batters and wicket keepers.",
  },
  {
    cat: "shoes",
    name: "Running shoes",
    img: shoeKit1,
    desc: "Cushioned everyday trainers and track-ready pairs.",
  },
  {
    cat: "shoes",
    name: "Badminton shoes",
    img: shoeKit2,
    desc: "Non-marking grip soles for indoor courts.",
  },
  {
    cat: "badminton",
    name: "Badminton rackets",
    img: badmintonKit1,
    desc: "Lightweight rackets for beginners through club players.",
  },
  {
    cat: "badminton",
    name: "Shuttlecocks",
    img: badmintonKit2,
    desc: "Feather and nylon shuttles by the tube.",
  },
  {
    cat: "football",
    name: "Footballs",
    img: footballKit1,
    desc: "Match and practice balls in standard sizes.",
  },
  {
    cat: "football",
    name: "Football boots",
    img: footballKit2,
    desc: "Studs for turf and ground, junior to senior sizes.",
  },
  {
    cat: "clothing",
    name: "Team jerseys",
    img: sportsClothing1,
    desc: "Jerseys and kits for teams, schools and academies.",
  },
  {
    cat: "clothing",
    name: "Track pants and tees",
    img: sportsClothing2,
    desc: "Comfortable training wear for every season.",
  },
  {
    cat: "swimming",
    name: "Goggles and caps",
    img: swimming1,
    desc: "Anti-fog goggles and silicone caps.",
  },
  {
    cat: "carom",
    name: "Carom boards",
    img: carom1,
    desc: "Smooth boards with coins, striker and powder.",
  },
  {
    cat: "skating",
    name: "Skates and guards",
    img: skating1,
    desc: "Skates with helmet, knee and elbow protection.",
  },
  {
    cat: "yoga",
    name: "Yoga mats",
    img: yoga1,
    desc: "Non-slip mats in different thicknesses.",
  },
];

const nameOf = (k) => CATS.find((c) => c.k === k)?.t ?? k;

/* ---------- small components ---------- */

function CatIcon({ k, className = "ico" }) {
  return (
    <svg
      className={className || undefined}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[k] }}
    />
  );
}

function Sym({ id }) {
  return (
    <svg aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

function ExtLink({ to, className, children, ...rest }) {
  return (
    <a
      className={className}
      href={LINKS[to]}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {children}
    </a>
  );
}

function SpriteDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
    >
      <defs>
        <symbol id="i-ig" viewBox="0 0 24 24">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="12"
            cy="12"
            r="4.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" />
        </symbol>
        <symbol id="i-wa" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 15l-.3-.2-3 .9.9-2.9-.2-.3A8.1 8.1 0 0 1 12.04 3.8Zm-3 3.9c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.1 3c.2.2 2 3.1 4.9 4.2 2.4.9 2.9.7 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3l-1.9-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.4-.5-.6-.5Z"
          />
        </symbol>
        <symbol id="i-star" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9L12 2.8Z"
          />
        </symbol>
        <symbol id="i-pin" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2Z"
          />
        </symbol>
        <symbol id="i-phone" viewBox="0 0 24 24">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"
          />
        </symbol>
        <symbol id="i-review" viewBox="0 0 48 48">
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
          />
        </symbol>
      </defs>
    </svg>
  );
}

function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="logo" href="#top">
          <i />
          City Sports
        </a>
        <nav className="nav" aria-label="Sections">
          <a href="#collection">Collection</a>
          <a href="#gallery">Gallery</a>
          <a href="#community">Community</a>
          <a href="#visit">Visit</a>
        </nav>
        {/* <ExtLink to="wa" className="btn btn-wa">
          <Sym id="i-wa" />
          WhatsApp
        </ExtLink> */}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <div className="hero">
      <svg
        className="court"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="var(--hero-line)" strokeWidth="2">
          <rect x="560" y="60" width="560" height="580" rx="4" />
          <line x1="560" y1="350" x2="1120" y2="350" />
          <circle cx="840" cy="350" r="90" />
          <rect x="690" y="60" width="300" height="130" />
          <rect x="690" y="510" width="300" height="130" />
          <path d="M740 190a100 100 0 0 0 200 0" />
          <path d="M740 510a100 100 0 0 1 200 0" />
        </g>
      </svg>
      <div className="wrap">
        <span className="kicker">Sports store · Every game under one roof</span>
        <h1 className="brand">
          <span className="city">City</span>
          <span className="sports">Sports</span>
        </h1>
        <p className="hero-sub">
          Clothing, shoes and complete kits for cricket, badminton, football,
          swimming and more.
          <small>खेल का पूरा सामान, एक ही दुकान पर</small>
        </p>
        <div className="cta">
          <ExtLink to="instagram" className="btn btn-ig">
            <Sym id="i-ig" />
            Follow on Instagram
          </ExtLink>
          <ExtLink to="review" className="btn btn-ghost">
            <Sym id="i-review" />
            Google Reviews
          </ExtLink>
          <ExtLink to="maps" className="btn btn-ghost">
            <Sym id="i-pin" />
            Google Maps
          </ExtLink>
          <ExtLink to="community" className="btn btn-wa">
            <Sym id="i-wa" />
            WhatsApp Community
          </ExtLink>
        </div>
      </div>
    </div>
  );
}

function Ticker() {
  const words = CATS.filter((c) => c.k !== "more").map((c) => c.t);
  return (
    <div className="ticker" aria-hidden="true">
      <div className="track">
        {[0, 1, 2, 3].flatMap((n) =>
          words.map((w) => <span key={`${n}-${w}`}>{w}</span>),
        )}
      </div>
    </div>
  );
}

function getCatImages(c) {
  if (Array.isArray(c.imgs)) return c.imgs.filter(Boolean);
  if (c.img) return [c.img];
  return [];
}

function CatCard({ cat: c }) {
  const images = getCatImages(c);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return undefined;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % images.length);
    }, 3500);
    return () => clearInterval(id);
  }, [images.length]);

  const hasImg = images.length > 0;

  return (
    <article
      className={
        "cat" +
        (c.k === "more" ? " more" : "") +
        (hasImg ? " has-img" : "")
      }
    >
      {hasImg && (
        <>
          {images.map((src, i) => (
            <div
              key={i}
              className={"cat-bg-slide" + (i === active ? " is-active" : "")}
              style={{ backgroundImage: `url("${src}")` }}
              aria-hidden="true"
            />
          ))}
          <div className="cat-bg-overlay" aria-hidden="true" />
        </>
      )}
      <CatIcon k={c.k} />
      <h3>{c.t}</h3>
      <p>{c.d}</p>
    </article>
  );
}

function Collection() {
  return (
    <section id="collection">
      <div className="wrap">
        <div className="head">
          <div>
            <span className="eyebrow">The collection</span>
            <h2 className="h2">
              Gear for <em>every</em> game
            </h2>
          </div>
          <p>
            Walk in with a sport in mind and walk out fully kitted. Ask us about
            anything you do not see listed.
          </p>
        </div>
        <div className="cats">
          {CATS.map((c) => (
            <CatCard key={c.k} cat={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery({ onOpen }) {
  const [current, setCurrent] = useState("all");
  const used = ["all", ...Array.from(new Set(ITEMS.map((i) => i.cat)))];
  const list = ITEMS.map((it, idx) => ({ ...it, idx })).filter(
    (i) => current === "all" || i.cat === current,
  );

  return (
    <section id="gallery" style={{ paddingTop: 30 }}>
      <div className="wrap">
        <div className="head">
          <div>
            <span className="eyebrow">Digital gallery</span>
            <h2 className="h2">
              On the <em>shelf</em>
            </h2>
          </div>
          <p>
            Tap any product to see it larger and ask about price or availability
            on WhatsApp.
          </p>
        </div>
        <div className="gal-bar" role="group" aria-label="Filter gallery">
          {used.map((k) => (
            <button
              key={k}
              type="button"
              className="chip"
              aria-pressed={k === current}
              onClick={() => setCurrent(k)}
            >
              {k === "all" ? "All" : nameOf(k)}
            </button>
          ))}
        </div>
        <div className="gal">
          {list.map((i) => (
            <button
              key={i.idx}
              type="button"
              className="tile"
              aria-label={i.name}
              onClick={() => onOpen(i.idx)}
            >
              {i.img ? (
                <img src={i.img} alt={i.name} />
              ) : (
                <div className="art">
                  <span className="ring" />
                  <CatIcon k={i.cat} className="" />
                </div>
              )}
              <div className="cap">
                <span>{nameOf(i.cat)}</span>
                <b>{i.name}</b>
              </div>
            </button>
          ))}
        </div>
        <p className="gal-note">
          Stock changes often. Message us for what is on the shelf today.
        </p>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community">
      <div className="wrap">
        <div className="social">
          <article className="card c-ig">
            <span
              className="eyebrow"
              style={{ color: "inherit", opacity: 0.7 }}
            >
              Instagram
            </span>
            <h3>New stock, first on Instagram</h3>
            <p>
              Fresh arrivals, offers and customer moments. Follow{" "}
              <span className="handle">{CONFIG.igHandle}</span>.
            </p>
            <ExtLink to="instagram" className="btn btn-ig">
              <Sym id="i-ig" />
              Follow us
            </ExtLink>
          </article>
          <article className="card c-gr">
            <span className="eyebrow">Google reviews</span>
            <div className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((n) => (
                <Sym key={n} id="i-star" />
              ))}
            </div>
            <h3>Shopped with us? Say so</h3>
            <ul className="steps">
              <li>Tap the button below</li>
              <li>Pick your stars</li>
              <li>Add a line about what you bought</li>
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <ExtLink to="review" className="btn btn-red">
                <Sym id="i-review" />
                {/* <IconGoogleReview /> */}
                Write a review
              </ExtLink>
              <ExtLink to="maps" className="btn btn-ghost">
                Read reviews
              </ExtLink>
            </div>
          </article>
          <article className="card c-wa">
            <span
              className="eyebrow"
              style={{ color: "inherit", opacity: 0.8 }}
            >
              WhatsApp community
            </span>
            <h3>Join the City Sports community</h3>
            <p>
              Offers, new arrivals and local match news, straight to your phone.
            </p>
            <ExtLink to="community" className="btn btn-wa">
              <Sym id="i-wa" />
              Join the community
            </ExtLink>
          </article>
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit">
      <div className="wrap">
        <div className="head">
          <div>
            <span className="eyebrow">Visit the store</span>
            <h2 className="h2">
              Come <em>try it on</em>
            </h2>
          </div>
          <p>
            Feel the grip, check the fit and test the rackets before you buy.
          </p>
        </div>
        <div className="visit">
          <div className="map">
            <svg
              className="streets"
              viewBox="0 0 600 400"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <g fill="none" stroke="var(--line)" strokeLinecap="round">
                <path d="M-20 90 L620 60" strokeWidth="16" />
                <path d="M-20 300 L620 330" strokeWidth="16" />
                <path d="M120 -20 L160 420" strokeWidth="14" />
                <path d="M430 -20 L400 420" strokeWidth="14" />
                <path d="M-20 200 L620 190" strokeWidth="22" />
                <path d="M280 -20 L300 420" strokeWidth="22" />
                <path d="M-20 150 L300 190" strokeWidth="6" />
                <path d="M300 260 L620 250" strokeWidth="6" />
              </g>
              <g fill="var(--pitch)" opacity=".18">
                <rect x="330" y="70" width="80" height="90" rx="8" />
                <rect x="40" y="230" width="90" height="60" rx="8" />
              </g>
            </svg>
            <div className="pin">
              <b>City Sports</b>
              <Sym id="i-pin" />
            </div>
            <ExtLink to="maps" className="btn btn-red">
              <Sym id="i-pin" />
              Get directions
            </ExtLink>
          </div>
          <div className="info">
            <dl>
              <div>
                <dt>Address</dt>
                <dd>{CONFIG.address}</dd>
              </div>
              <div>
                <dt>Open</dt>
                <dd>{CONFIG.hours}</dd>
              </div>
              <div>
                <dt>Call or WhatsApp</dt>
                <dd>{CONFIG.phone}</dd>
              </div>
            </dl>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <ExtLink to="maps" className="btn btn-ink">
                <Sym id="i-pin" />
                Open in Maps
              </ExtLink>
              <ExtLink to="wa" className="btn btn-wa">
                <Sym id="i-wa" />
                Chat now
              </ExtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ onToast }) {
  const phoneRef = useRef(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.phone);
      onToast("Number copied");
    } catch {
      const r = document.createRange();
      r.selectNodeContents(phoneRef.current);
      const s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
      onToast("Number selected, press copy");
    }
  };

  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="big">
              Let's get you <em>game ready</em>
            </div>
            <p>
              Ask about sizes, kits for your team or school, or what is back in
              stock.
            </p>
          </div>
          <div>
            <span className="eyebrow" style={{ color: "var(--hero-muted)" }}>
              Contact
            </span>
            <div className="phone-row" style={{ marginTop: 8 }}>
              <span className="phone-num" ref={phoneRef}>
                {CONFIG.phone}
              </span>
              <button className="copy" type="button" onClick={copy}>
                Copy number
              </button>
            </div>
            <div className="cta">
              <ExtLink to="wa" className="btn btn-wa">
                <Sym id="i-wa" />
                WhatsApp
              </ExtLink>
              <ExtLink to="maps" className="btn btn-red">
                <Sym id="i-pin" />
                Directions
              </ExtLink>
              <ExtLink to="instagram" className="btn btn-ig">
                <Sym id="i-ig" />
                Instagram
              </ExtLink>
            </div>
          </div>
        </div>
        <div className="legal">
          <span>© City Sports. All rights reserved.</span>
          <span>{CONFIG.address}</span>
        </div>
      </div>
    </footer>
  );
}

function Lightbox({ index, onClose }) {
  const closeRef = useRef(null);
  const open = index !== null;
  const it = open ? ITEMS[index] : null;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, onClose]);

  return (
    <div
      className={"lb" + (open ? " open" : "")}
      role="dialog"
      aria-modal="true"
      aria-label="Product preview"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {it && (
        <div className="lb-card">
          <div className="lb-art">
            {it.img ? (
              <img src={it.img} alt={it.name} />
            ) : (
              <CatIcon k={it.cat} className="" />
            )}
            <button
              className="lb-x"
              type="button"
              aria-label="Close"
              onClick={onClose}
            >
              ×
            </button>
          </div>
          <div className="lb-body">
            <span className="eyebrow">{nameOf(it.cat)}</span>
            <h3>{it.name}</h3>
            <p>{it.desc}</p>
            <div className="lb-actions">
              <a
                className="btn btn-wa"
                target="_blank"
                rel="noopener noreferrer"
                href={
                  "https://wa.me/" +
                  CONFIG.whatsappNumber +
                  "?text=" +
                  encodeURIComponent(
                    "Hi City Sports, I am interested in: " +
                      it.name +
                      ". Is it available?",
                  )
                }
              >
                <Sym id="i-wa" />
                Ask about this
              </a>
              <button
                ref={closeRef}
                className="btn btn-ghost"
                type="button"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- app ---------- */

export default function CitySports() {
  const [lbIndex, setLbIndex] = useState(null);
  const [toast, setToast] = useState(null);
  const closeLb = useCallback(() => setLbIndex(null), []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div className="cs-app">
      <style>{CSS}</style>
      <SpriteDefs />
      <div className="safe-top" />
      <Header />
      <main id="top">
        <Hero />
        <Ticker />
        {/* <Collection /> */}

        <Gallery onOpen={setLbIndex} />
        <div className="court-divider" aria-hidden="true" />
        <Community />
        <div className="court-divider" aria-hidden="true" />
        <Visit />
      </main>
      <Footer onToast={setToast} />
      <ExtLink to="wa" className="fab" aria-label="Chat on WhatsApp">
        <Sym id="i-wa" />
      </ExtLink>
      <Lightbox index={lbIndex} onClose={closeLb} />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

/* ---------- styles (scoped under .cs-app) ---------- */

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap");

.cs-app {
  --bg: #F7F7F5; --surface: #FFFFFF; --ink: #0D2B4E; --muted: #4A5F7A; --line: #DCE2E8;
  --accent: #E63946; --volt: #D4FF3D; --volt-dark: #A8CC1F; --volt-ink: #081B33;
  --navy-light: #1E4573; --pitch: #2F8F5B;
  --hero-bg: #081B33; --hero-fg: #FFFFFF; --hero-line: rgba(255,255,255,.14); --hero-muted: #A9BDD6;
  --tile-a: #E8EDF3; --tile-b: #D6E0EB;
  --font-display: "Big Shoulders Display", "Arial Narrow", Impact, sans-serif;
  --font-body: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "DM Mono", ui-monospace, Menlo, monospace;
  color-scheme: light;
}
@media (prefers-color-scheme: dark) {
  .cs-app {
    --bg: #061426; --surface: #0D2B4E; --ink: #F7F7F5; --muted: #9FB4CC; --line: #1E4573;
    --accent: #D4FF3D; --pitch: #4CC58A;
    --hero-bg: #040E1C; --tile-a: #12335C; --tile-b: #1A4373;
    color-scheme: dark;
  }
}
.cs-app, .cs-app * { box-sizing: border-box; }
.cs-app {
  background: var(--bg); color: var(--ink);
  font-family: var(--font-body); font-size: 16px; line-height: 1.6;
  min-height: 100vh;
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
html { scroll-behavior: smooth; scroll-padding-top: env(safe-area-inset-top, 0px); }
.cs-app .safe-top { position: fixed; inset: 0 0 auto; height: env(safe-area-inset-top, 0px); z-index: 60; background: var(--hero-bg); }
.cs-app a { color: inherit; }
.cs-app svg { display: block; }
.cs-app img { max-width: 100%; }
.cs-app .wrap {
  max-width: 1180px; margin-inline: auto;
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
}
.cs-app :focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; border-radius: 6px; }
.cs-app h1, .cs-app h2, .cs-app h3 { text-wrap: balance; margin: 0; }
.cs-app .eyebrow { font-family: var(--font-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
.cs-app .h2 { font-family: var(--font-display); font-weight: 800; text-transform: uppercase; line-height: .95; font-size: clamp(40px, 7vw, 72px); letter-spacing: .005em; }
.cs-app .h2 em { font-style: normal; color: var(--accent); }

/* buttons */
.cs-app .btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  min-height: 48px; padding: 0 22px; border-radius: 999px; border: 2px solid transparent;
  font: 600 15px/1 var(--font-body); text-decoration: none; cursor: pointer;
  transition: transform .15s ease, background .15s ease, color .15s ease, border-color .15s ease;
}
.cs-app .btn svg { width: 20px; height: 20px; flex: none; }
.cs-app .btn:hover { transform: translateY(-2px); }
.cs-app .btn-red { background: var(--volt); color: var(--volt-ink); box-shadow: 0 8px 20px rgba(168,204,31,.28); }
.cs-app .btn-red:hover { background: var(--volt-dark); }
.cs-app .btn-ig {
  background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
  background-origin: border-box;
  background-clip: border-box;
  border-color: transparent;
  color: #fff;
}
.cs-app .btn-wa { background: #25D366; color: #06210F; }
.cs-app .btn-ghost { border-color: currentColor; background: transparent; }
.cs-app .btn-ghost:hover { background: rgba(127,127,127,.14); }
.cs-app .btn-ink { background: var(--ink); color: var(--bg); }

/* header */
.cs-app .top { position: sticky; top: env(safe-area-inset-top, 0px); z-index: 50; background: var(--hero-bg); color: var(--hero-fg); border-bottom: 1px solid var(--hero-line); }
.cs-app .top .wrap { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 64px; }
.cs-app .logo { font-family: var(--font-display); font-weight: 900; font-size: 26px; letter-spacing: .04em; text-decoration: none; text-transform: uppercase; display: flex; align-items: center; gap: 10px; }
.cs-app .logo i { display: inline-block; width: 14px; height: 14px; border-radius: 50%; background: var(--volt); }
.cs-app .nav { display: flex; gap: 26px; font-size: 14px; font-weight: 500; }
.cs-app .nav a { text-decoration: none; color: var(--hero-muted); }
.cs-app .nav a:hover { color: var(--hero-fg); }
.cs-app .top .btn { min-height: 40px; padding: 0 16px; font-size: 14px; }
@media (max-width: 760px) { .cs-app .nav { display: none; } }

/* hero */
.cs-app .hero { background: linear-gradient(160deg, var(--hero-bg), color-mix(in srgb, var(--navy-light) 55%, var(--hero-bg))); color: var(--hero-fg); position: relative; overflow: hidden; }
.cs-app .hero .court { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.cs-app .hero .wrap { position: relative; padding-block: 56px 64px; }
.cs-app .kicker { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-mono); font-size: 12px; letter-spacing: .16em; text-transform: uppercase; color: var(--hero-muted); }
.cs-app .kicker::before { content: ""; width: 34px; height: 2px; background: var(--volt); }
.cs-app .brand { font-family: var(--font-display); font-weight: 900; text-transform: uppercase; line-height: .82; font-size: clamp(76px, 22vw, 270px); letter-spacing: .01em; margin-top: 18px; }
.cs-app .brand .city { display: block; -webkit-text-stroke: 2px var(--hero-fg); color: transparent; }
.cs-app .brand .sports { display: inline-block; position: relative; padding: .02em .12em 0 .08em; color: var(--volt-ink); transform: rotate(-2deg); margin-top: .04em; z-index: 0; isolation: isolate; }
.cs-app .brand .sports::before { content: ""; position: absolute; inset: 6% 0 2% 0; background: var(--volt); z-index: -1; transform: skewX(-8deg); }
.cs-app .hero-sub { max-width: 560px; margin: 28px 0 0; font-size: clamp(17px, 2.2vw, 20px); color: var(--hero-fg); }
.cs-app .hero-sub small { display: block; margin-top: 6px; color: var(--hero-muted); font-size: 15px; }
.cs-app .cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
.cs-app .cta .btn { flex: 0 1 auto; }
.cs-app .cta .btn-ghost { color: var(--hero-fg); }

/* ticker */
.cs-app .ticker { background: var(--volt); color: var(--volt-ink); overflow: hidden; border-block: 2px solid var(--hero-bg); }
.cs-app .ticker .track { display: flex; width: max-content; animation: cs-slide 36s linear infinite; }
.cs-app .ticker span { font-family: var(--font-display); font-weight: 800; font-size: 24px; text-transform: uppercase; letter-spacing: .06em; padding: 10px 22px; white-space: nowrap; display: flex; align-items: center; gap: 44px; }
.cs-app .ticker span::after { content: "●"; font-size: 10px; }
@keyframes cs-slide { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .cs-app .ticker .track { animation: none; }
  html { scroll-behavior: auto; }
  .cs-app .btn { transition: none; }
}

/* divider */
.cs-app .court-divider { height: 16px; background: var(--hero-bg); position: relative; }
.cs-app .court-divider::before { content: ""; position: absolute; top: 50%; left: 0; right: 0; height: 2px; transform: translateY(-50%); opacity: .8; background-image: repeating-linear-gradient(90deg, var(--hero-fg) 0 20px, transparent 20px 36px); }

/* sections */
.cs-app section { padding-block: clamp(56px, 8vw, 104px); }
.cs-app .head { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 16px 40px; margin-bottom: 40px; }
.cs-app .head p { max-width: 420px; margin: 0; color: var(--muted); }
.cs-app .head > div { display: grid; gap: 12px; }

/* categories */
.cs-app .cats { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr)); gap: 16px; }
.cs-app .cat { background: var(--surface); border: 1px solid var(--line); border-radius: 18px; padding: 24px; display: grid; gap: 14px; align-content: start; min-width: 0; transition: transform .2s ease, border-color .2s ease; }
.cs-app .cat { position: relative; overflow: hidden; isolation: isolate; }
.cs-app .cat > :not(.cat-bg):not(.cat-bg-slide):not(.cat-bg-overlay) { position: relative; z-index: 1; }
.cs-app .cat .cat-bg,
.cs-app .cat .cat-bg-slide { position: absolute; inset: 0; z-index: 0; background-size: cover; background-position: center; transition: transform .4s ease, opacity .8s ease; }
.cs-app .cat .cat-bg-slide { opacity: 0; }
.cs-app .cat .cat-bg-slide.is-active { opacity: 1; }
.cs-app .cat .cat-bg-overlay { position: absolute; inset: 0; z-index: 0; background: linear-gradient(180deg, rgba(8,27,51,.35) 0%, rgba(8,27,51,.88) 100%); pointer-events: none; }
.cs-app .cat.has-img { min-height: 280px; align-content: end; color: #fff; border-color: transparent; }
.cs-app .cat.has-img p { color: #fff; opacity: .88; }
.cs-app .cat.has-img .ico { color: var(--volt); }
.cs-app .cat.has-img:hover .cat-bg,
.cs-app .cat.has-img:hover .cat-bg-slide.is-active { transform: scale(1.06); }
.cs-app .cat:hover { transform: translateY(-4px); border-color: var(--accent); }
.cs-app .cat .ico { width: 64px; height: 64px; color: var(--accent); }
.cs-app .cat h3 { font-family: var(--font-display); font-weight: 800; font-size: 30px; text-transform: uppercase; letter-spacing: .02em; line-height: 1; }
.cs-app .cat p { margin: 0; color: var(--muted); font-size: 15px; }
.cs-app .cat.more { background: var(--navy-light); color: #fff; border-color: var(--navy-light); }
.cs-app .cat.more p { color: #fff; opacity: .85; }
.cs-app .cat.more .ico { color: var(--volt); }

/* gallery */
.cs-app .gal-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
.cs-app .chip { min-height: 40px; padding: 0 18px; border-radius: 999px; border: 1.5px solid var(--line); background: var(--surface); color: var(--ink); font: 600 14px var(--font-body); cursor: pointer; }
.cs-app .chip[aria-pressed="true"] { background: var(--ink); color: var(--bg); border-color: var(--ink); }
.cs-app .gal { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); gap: 14px; }
.cs-app .tile { position: relative; border: 0; padding: 0; text-align: left; cursor: pointer; border-radius: 18px; overflow: hidden; background: linear-gradient(160deg, var(--tile-a), var(--tile-b)); aspect-ratio: 4 / 5; max-width: 100%; color: var(--ink); font: inherit; transition: transform .2s ease; }
.cs-app .tile:hover { transform: translateY(-4px); }
.cs-app .tile .art { position: absolute; inset: 0; display: grid; place-items: center; color: var(--ink); }
.cs-app .tile .art svg { width: 52%; height: auto; opacity: .9; }
.cs-app .tile .art .ring { position: absolute; width: 74%; aspect-ratio: 1; border-radius: 50%; border: 2px dashed color-mix(in srgb, var(--accent) 55%, transparent); }
.cs-app .tile img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.cs-app .tile .cap { position: absolute; inset: auto 0 0 0; padding: 40px 16px 14px; background: linear-gradient(transparent, rgba(5,15,16,.78)); color: #fff; }
.cs-app .tile .cap b { display: block; font-family: var(--font-display); font-size: 24px; text-transform: uppercase; letter-spacing: .03em; line-height: 1.05; }
.cs-app .tile .cap span { font-family: var(--font-mono); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; opacity: .85; }
.cs-app .gal-note { margin-top: 20px; color: var(--muted); font-size: 14px; }

/* lightbox */
.cs-app .lb { position: fixed; inset: 0; z-index: 80; display: none; place-items: center; background: rgba(4,12,13,.82); padding: 20px max(16px, env(safe-area-inset-left, 0px)) 20px max(16px, env(safe-area-inset-right, 0px)); }
.cs-app .lb.open { display: grid; }
.cs-app .lb-card { width: min(520px, 100%); background: var(--surface); color: var(--ink); border-radius: 22px; overflow: hidden; max-height: 100%; overflow-y: auto; }
.cs-app .lb-art { aspect-ratio: 1; background: linear-gradient(160deg, var(--tile-a), var(--tile-b)); display: grid; place-items: center; position: relative; }
.cs-app .lb-art svg { width: 50%; height: auto; }
.cs-app .lb-art img { width: 100%; height: 100%; object-fit: cover; }
.cs-app .lb-body { padding: 22px; display: grid; gap: 12px; }
.cs-app .lb-body h3 { font-family: var(--font-display); font-weight: 800; font-size: 36px; text-transform: uppercase; line-height: 1; }
.cs-app .lb-body p { margin: 0; color: var(--muted); }
.cs-app .lb-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 4px; }
.cs-app .lb-x { position: absolute; top: 12px; right: 12px; width: 44px; height: 44px; border-radius: 50%; border: 0; background: var(--ink); color: var(--bg); font-size: 22px; cursor: pointer; }

/* social */
.cs-app .social { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 16px; }
.cs-app .card { border-radius: 22px; padding: clamp(24px, 4vw, 36px); display: grid; gap: 16px; align-content: start; min-width: 0; }
.cs-app .card h3 { font-family: var(--font-display); font-weight: 800; text-transform: uppercase; font-size: clamp(32px, 5vw, 46px); line-height: .95; }
.cs-app .card p { margin: 0; }
.cs-app .card .btn { justify-self: start; }
.cs-app .c-ig { background: var(--hero-bg); color: var(--hero-fg); }
.cs-app .c-ig p { opacity: .8; }
.cs-app .c-gr { background: var(--surface); border: 1px solid var(--line); }
.cs-app .c-gr p { color: var(--muted); }
.cs-app .c-wa { background: var(--navy-light); color: #fff; }
.cs-app .stars { display: flex; gap: 4px; color: #F5B301; }
.cs-app .stars svg { width: 28px; height: 28px; }
.cs-app .steps { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; font-size: 15px; color: var(--muted); }
.cs-app .steps li { display: flex; gap: 10px; }
.cs-app .steps li::before { content: "→"; color: var(--accent); font-weight: 700; }
.cs-app .handle { font-family: var(--font-mono); font-size: 14px; letter-spacing: .06em; }
.cs-app .c-ig .eyebrow, .cs-app .c-wa .eyebrow { color: var(--volt) !important; opacity: 1 !important; }

/* visit */
.cs-app .visit { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 16px; }
@media (max-width: 820px) { .cs-app .visit { grid-template-columns: minmax(0, 1fr); } }
.cs-app .map { position: relative; border-radius: 22px; overflow: hidden; min-height: 340px; background: var(--tile-a); border: 1px solid var(--line); }
.cs-app .map svg.streets { position: absolute; inset: 0; width: 100%; height: 100%; }
.cs-app .pin { position: absolute; left: 50%; top: 46%; transform: translate(-50%, -100%); display: grid; justify-items: center; gap: 6px; }
.cs-app .pin b { background: var(--ink); color: var(--bg); font-family: var(--font-display); letter-spacing: .06em; font-size: 20px; text-transform: uppercase; padding: 6px 14px; border-radius: 999px; white-space: nowrap; }
.cs-app .pin svg { width: 48px; height: 60px; color: var(--accent); filter: drop-shadow(0 6px 6px rgba(0,0,0,.25)); }
.cs-app .map .btn { position: absolute; left: 16px; bottom: 16px; }
.cs-app .info { background: var(--surface); border: 1px solid var(--line); border-radius: 22px; padding: clamp(24px, 4vw, 36px); display: grid; gap: 22px; align-content: start; min-width: 0; }
.cs-app .info dl { margin: 0; display: grid; gap: 16px; }
.cs-app .info dt { font-family: var(--font-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
.cs-app .info dd { margin: 2px 0 0; font-size: 18px; font-weight: 500; overflow-wrap: anywhere; }

/* footer */
.cs-app footer { background: var(--hero-bg); color: var(--hero-fg); padding-block: 56px 96px; }
.cs-app .foot { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 32px; }
@media (max-width: 760px) { .cs-app .foot { grid-template-columns: minmax(0, 1fr); } }
.cs-app .foot .big { font-family: var(--font-display); font-weight: 900; text-transform: uppercase; font-size: clamp(44px, 9vw, 96px); line-height: .88; }
.cs-app .foot .big em { font-style: normal; color: var(--volt); }
.cs-app .foot p { color: var(--hero-muted); margin: 14px 0 0; max-width: 420px; }
.cs-app .phone-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.cs-app .phone-num { font-family: var(--font-mono); font-size: clamp(22px, 5vw, 30px); letter-spacing: .04em; user-select: all; }
.cs-app .copy { min-height: 36px; padding: 0 14px; border-radius: 999px; border: 1.5px solid var(--hero-line); background: transparent; color: var(--hero-fg); font: 600 13px var(--font-body); cursor: pointer; }
.cs-app .foot .cta { margin-top: 20px; }
.cs-app .legal { margin-top: 40px; padding-top: 20px; border-top: 1px solid var(--hero-line); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; color: var(--hero-muted); font-size: 13px; }

/* floating whatsapp + toast */
.cs-app .fab { position: fixed; z-index: 70; right: calc(16px + env(safe-area-inset-right, 0px)); bottom: calc(16px + env(safe-area-inset-bottom, 0px)); width: 58px; height: 58px; border-radius: 50%; background: #25D366; color: #06210F; display: grid; place-items: center; box-shadow: 0 10px 24px rgba(0,0,0,.3); text-decoration: none; }
.cs-app .fab svg { width: 30px; height: 30px; }
.cs-app .toast { position: fixed; left: 50%; bottom: calc(24px + env(safe-area-inset-bottom, 0px)); transform: translateX(-50%); background: var(--ink); color: var(--bg); padding: 10px 18px; border-radius: 999px; font-size: 14px; z-index: 90; }
`;
