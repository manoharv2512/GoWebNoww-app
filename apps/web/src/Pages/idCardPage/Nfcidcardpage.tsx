import {
  Fragment, useCallback, useEffect, useRef, useState,
  type KeyboardEvent, type MouseEvent,
} from "react";
import "./nfc-id-card.css";
import { IdCard } from "./Idcard";
import { Compare, Cta, Footer, How, MarqueeStrips, Privacy, Specs, TapDemo, UseCases } from "./Staticsections";
import { cx, prefersReducedMotion, vars } from "./util";
import {
  ATT_POINTS, FIELDS, HERO_CHIPS, LANYARD_COLOURS, NAV_LINKS, PAGE_DESC, PAGE_TITLE,
  PEOPLE, SITE_URL, WA_DEMO_URL, WA_URL, type Side,
} from "./data";

/* ============================================================================
   Page root
   ============================================================================ */

interface NfcIdCardPageProps {
  /** Show this page's own top nav + footer. Set false if your app already has them. */
  standalone?: boolean;
}

export default function NfcIdCardPage({ standalone = true }: NfcIdCardPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [lanyard, setLanyard] = useState(LANYARD_COLOURS[0]);

  /* <title> + meta description (restored when the page unmounts) */
  useEffect(() => {
    const prevTitle = document.title;
    document.title = PAGE_TITLE;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const created = !meta;
    const prevDesc = meta?.content ?? "";
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = PAGE_DESC;
    return () => {
      document.title = prevTitle;
      if (created) meta?.remove();
      else if (meta) meta.content = prevDesc;
    };
  }, []);

  /* smooth in-page scrolling (the original set this on <html>) */
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    return () => { html.style.scrollBehavior = prev; };
  }, []);

  /* top scroll-progress bar */
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const bar = progressRef.current;
      if (bar) bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* fade-up reveal: adds `nfc-in` the first time an element enters the viewport */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>(".nfc-reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("nfc-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("nfc-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.14 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className="nfc-page"
      lang="hi"
      style={vars({ "--lan-a": lanyard.a, "--lan-text": lanyard.t })}
    >
      <div className="nfc-progress" ref={progressRef} />
      {standalone && <Nav />}
      <Hero lanyardId={lanyard.id} onLanyard={setLanyard} />
      <MarqueeStrips />
      <Compare />
      <Anatomy />
      <TapDemo />
      <Attendance />
      <UseCases />
      <Privacy />
      <Specs />
      <How />
      <Cta />
      {standalone && <Footer />}
      <a href={WA_URL} className="nfc-wa" aria-label="WhatsApp par baat karo">💬</a>
    </div>
  );
}

/* ============================================================================
   Nav
   ============================================================================ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nfc-nav">
      <div className="nfc-nav-inner">
        <a href={SITE_URL} className="nfc-logo">knect<span>aa</span></a>
        <ul className={cx("nfc-nav-links", open && "nfc-open")}>
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} className={l.cta ? "nfc-nav-cta" : undefined} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className="nfc-nav-toggle" aria-label="Menu kholo" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          ☰
        </button>
      </div>
    </nav>
  );
}

/* ============================================================================
   Hero: auto-flip, click-flip, mouse tilt, lanyard colour swatches
   ============================================================================ */

function Hero({
  lanyardId,
  onLanyard,
}: {
  lanyardId: string;
  onLanyard: (c: (typeof LANYARD_COLOURS)[number]) => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const tiltRef = useRef<HTMLDivElement>(null);

  const startAuto = useCallback(() => {
    if (prefersReducedMotion()) return;
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setFlipped((f) => !f), 4300);
  }, []);

  useEffect(() => {
    startAuto();
    return () => window.clearInterval(timer.current);
  }, [startAuto]);

  const flip = () => {
    setFlipped((f) => !f);
    startAuto();
  };

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const tilt = tiltRef.current;
    if (!tilt || prefersReducedMotion() || !window.matchMedia("(pointer:fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `perspective(900px) rotateY(${x * 20}deg) rotateX(${-y * 16}deg)`;
  };
  const onLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flip();
    }
  };

  return (
    <header className="nfc-hero" id="top">
      <div className="nfc-wrap nfc-hero-inner">
        <div>
          <span className="nfc-eyebrow"><i /> Knectaa One-Tap ID</span>
          <h1>
            Ek Tap. <span className="nfc-grad">Poori Pehchaan.</span><br />
            Student Ka <em>Smart ID Card</em>
          </h1>
          <p className="nfc-sub">
            School aur institute ka ID card ab sirf photo wala plastic nahi. Knectaa NFC card mein student ki poori jaankari hai: ek tap se profile khulti hai, attendance lagti hai, aur emergency mein guardian ka number turant mil jaata hai.
          </p>
          <div className="nfc-hero-ctas">
            <a href={WA_DEMO_URL} className="nfc-btn nfc-btn-primary">Free Sample Card Mangao →</a>
            <a href="#anatomy" className="nfc-btn nfc-btn-ghost">Card Andar Se Dekho</a>
          </div>
          <div className="nfc-hero-chips">
            {HERO_CHIPS.map(([b, rest]) => (
              <span className="nfc-chip" key={b}><b>{b}</b> {rest}</span>
            ))}
          </div>
        </div>

        <div className="nfc-hero-stage" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div className="nfc-orb nfc-o1" /><div className="nfc-orb nfc-o2" />
          <div className="nfc-ring" /><div className="nfc-ring nfc-r2" /><div className="nfc-ring nfc-r3" />
          <span className="nfc-fchip nfc-c1">📲 <b>Tap</b> → profile khule</span>
          <span className="nfc-fchip nfc-c2">🩸 Blood group · Emergency</span>
          <span className="nfc-fchip nfc-c3">✅ Attendance <b>auto</b></span>

          <div className="nfc-swing">
            <div className="nfc-tilt" ref={tiltRef}>
              <IdCard
                className="nfc-hero-card"
                lanyard
                flipped={flipped}
                role="button"
                tabIndex={0}
                aria-label="Card ko palatne ke liye click karo"
                onClick={flip}
                onKeyDown={onKey}
              />
            </div>
          </div>

          <div className="nfc-stage-foot">
            <span className="nfc-flip-hint">↻ card pe click karo — palat jaayega</span>
            <div className="nfc-swatches" role="group" aria-label="Lanyard ka rang chuno">
              <span className="nfc-sw-label">LANYARD COLOUR</span>
              {LANYARD_COLOURS.map((c) => (
                <button
                  type="button"
                  key={c.id}
                  className={cx("nfc-sw", c.id === lanyardId && "nfc-on")}
                  style={{ background: c.a }}
                  aria-label={c.label}
                  aria-pressed={c.id === lanyardId}
                  onClick={() => onLanyard(c)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ============================================================================
   Card anatomy: list <-> card highlight, auto-cycling, front/back tabs
   ============================================================================ */

function Anatomy() {
  const [active, setActive] = useState(FIELDS[0].key);
  const autoRef = useRef<number | undefined>(undefined);
  const resumeRef = useRef<number | undefined>(undefined);
  const idxRef = useRef(0);

  const tick = useCallback(() => {
    setActive(FIELDS[idxRef.current % FIELDS.length].key);
    idxRef.current += 1;
  }, []);
  const stop = useCallback(() => window.clearInterval(autoRef.current), []);
  const startAuto = useCallback(() => {
    if (prefersReducedMotion()) return;
    stop();
    autoRef.current = window.setInterval(tick, 2600);
  }, [stop, tick]);

  useEffect(() => {
    idxRef.current = 0;
    tick();
    startAuto();
    return () => {
      stop();
      window.clearTimeout(resumeRef.current);
    };
  }, [tick, startAuto, stop]);

  /* hover / focus: pause auto-cycling and jump to that field */
  const focusField = (n: number) => {
    stop();
    idxRef.current = n + 1;
    setActive(FIELDS[n].key);
  };
  /* click / tab: same, but resume auto-cycling after 6 s */
  const pickField = (n: number) => {
    focusField(n);
    window.clearTimeout(resumeRef.current);
    resumeRef.current = window.setTimeout(startAuto, 6000);
  };

  const current = FIELDS.find((f) => f.key === active) ?? FIELDS[0];
  const tabs: { side: Side; label: string }[] = [
    { side: "front", label: "Front Side" },
    { side: "back", label: "Back Side" },
  ];

  return (
    <section className="nfc-section-pad nfc-anatomy" id="anatomy">
      <div className="nfc-wrap">
        <div className="nfc-section-head nfc-reveal">
          <span className="nfc-section-tag">Card Ke Andar</span>
          <h2>Har Detail Ki Apni Jagah</h2>
          <p>Front pe pehchaan, back pe emergency aur security. List pe hover ya tap karo, card pe wahi hissa chamak jaayega.</p>
        </div>

        <div className="nfc-ana-grid">
          <div className="nfc-ana-left nfc-reveal">
            <IdCard
              className="nfc-ana-card"
              lanyard
              flipped={current.side === "back"}
              lanHl={active === "lanyard"}
              hl={active}
            />
            <div className="nfc-tabs" role="tablist">
              {tabs.map((t) => (
                <button
                  type="button"
                  key={t.side}
                  role="tab"
                  aria-selected={current.side === t.side}
                  className={cx("nfc-tab", current.side === t.side && "nfc-on")}
                  onClick={() => pickField(FIELDS.findIndex((f) => f.side === t.side))}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="nfc-ana-list nfc-reveal" onMouseLeave={startAuto}>
            {FIELDS.map((f, i) => (
              <Fragment key={f.key}>
                {f.heading && <h3>{f.heading}</h3>}
                <button
                  type="button"
                  className={cx("nfc-field-item", active === f.key && "nfc-active")}
                  onMouseEnter={() => focusField(i)}
                  onFocus={() => focusField(i)}
                  onClick={() => pickField(i)}
                >
                  <span className="nfc-num">{f.num}</span>
                  <span>
                    <b>{f.title}</b>
                    <span className="nfc-d">{f.desc}</span>
                  </span>
                </button>
              </Fragment>
            ))}

            <div className="nfc-nfc-note">
              <b>NFC chip ke andar:</b> yeh saari jaankari ek digital profile mein hoti hai, jaise <code>knectaa.com/vc/aarav-deshmukh</code>. Ek tap pe khulta hai, aur contact bhi phone mein save ho sakta hai.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   Live attendance demo
   ============================================================================ */

interface Entry { id: number; name: string; cls: string; mins: number; late: boolean }
interface AttState { feed: Entry[]; present: number; late: number; mins: number; p: number; id: number }

const TOTAL_STUDENTS = 480;

function addEntry(prev: AttState, initial: boolean): AttState {
  const [name, cls] = PEOPLE[prev.p % PEOPLE.length];
  const mins = prev.mins + (Math.random() < 0.6 ? 0 : 1);
  const late = Math.random() < 0.15;
  const entry: Entry = { id: prev.id, name, cls, mins, late };
  return {
    feed: [entry, ...prev.feed].slice(0, 5),
    present: initial ? prev.present : prev.present + 1,
    late: !initial && late ? prev.late + 1 : prev.late,
    mins,
    p: prev.p + 1,
    id: prev.id + 1,
  };
}

function Attendance() {
  const [att, setAtt] = useState<AttState>(() => {
    let s: AttState = { feed: [], present: 312, late: 9, mins: 2, p: 0, id: 0 };
    for (let i = 0; i < 5; i++) s = addEntry(s, true);
    return s;
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = window.setInterval(() => setAtt((s) => addEntry(s, false)), 2300);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section className="nfc-section-pad nfc-attendance" id="attendance">
      <div className="nfc-wrap nfc-att-grid">
        <div className="nfc-att-copy nfc-reveal">
          <span className="nfc-section-tag">Digital Attendance</span>
          <h2>Gate Pe Tap, Class Mein Attendance</h2>
          <p>Teacher ko register nahi bharna padta, aur school office ko dopahar tak intezaar nahi karna padta. Student aate hi tap karta hai, aur dashboard live update hota hai.</p>
          <ul className="nfc-att-points">
            {ATT_POINTS.map(([b, t]) => (
              <li key={b}><i>✓</i><span><b>{b}</b> {t}</span></li>
            ))}
          </ul>
        </div>

        <div className="nfc-att nfc-reveal" style={vars({ "--d": ".12s" })} aria-label="Live attendance demo">
          <div className="nfc-att-head">🚪 Main Gate · Live Attendance <span className="nfc-live"><i />LIVE</span></div>
          <div className="nfc-att-stats">
            <div><b>{att.present}</b><span>PRESENT</span></div>
            <div><b>{att.late}</b><span>LATE</span></div>
            <div><b>{TOTAL_STUDENTS}</b><span>TOTAL</span></div>
          </div>
          <div className="nfc-att-bar">
            <i style={{ width: `${Math.min(100, (att.present / TOTAL_STUDENTS) * 100)}%` }} />
          </div>
          <ul className="nfc-att-feed">
            {att.feed.map((e) => (
              <li key={e.id}>
                <div className="nfc-av">{e.name[0]}</div>
                <div>
                  <b>{e.name}</b>
                  <small>Class {e.cls} · 08:{String(e.mins).padStart(2, "0")} AM</small>
                </div>
                <span className={cx("nfc-st", e.late ? "nfc-late" : "nfc-ok")}>{e.late ? "LATE" : "ON TIME"}</span>
              </li>
            ))}
          </ul>
          <div className="nfc-att-note">💬 Parent ko alert gaya: “Aapka bachcha school pahunch gaya ✅”</div>
        </div>
      </div>
    </section>
  );
}