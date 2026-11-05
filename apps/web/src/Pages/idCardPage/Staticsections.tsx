import { IdCard, Avatar } from "./Idcard";
import { vars } from "./util";
import {
  COMPARE_ROWS, EMAIL, FOOTER_SERVICES, HOW_STEPS, MARQUEE_EN, MARQUEE_HI, ORGS,
  PRIVACY_LEVELS, SITE_URL, SPECS, TAP_STEPS, USE_CASES, WA_DEMO_URL,
} from "./data";

/* ---------------- Marquee strips ---------------- */
export function MarqueeStrips() {
  return (
    <>
      <div className="nfc-marquee-strip nfc-alt" aria-hidden="true">
        <div className="nfc-marquee-track nfc-ltr">
          {[...MARQUEE_EN, ...MARQUEE_EN].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>
      <div className="nfc-marquee-strip" aria-hidden="true">
        <div className="nfc-marquee-track nfc-rtl">
          {[...MARQUEE_HI, ...MARQUEE_HI].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>
    </>
  );
}

/* ---------------- Pehle vs Ab ---------------- */
export function Compare() {
  return (
    <section className="nfc-section-pad nfc-compare" id="why">
      <div className="nfc-wrap">
        <div className="nfc-section-head nfc-reveal">
          <span className="nfc-section-tag" style={{ color: "var(--color-accent-primary)" }}>Pehle vs Ab</span>
          <h2 style={{ color: "var(--color-text-on-light)" }}>Purana ID Card Sirf Dikhta Hai. Knectaa Kaam Karta Hai.</h2>
          <p>Paper register, kho jaane wale cards, late pahunchti khabar. Ek NFC tap in sab ko aasan bana deta hai.</p>
        </div>
        <div className="nfc-cmp-table nfc-reveal">
          <div className="nfc-cmp-row nfc-cmp-head">
            <div className="nfc-cmp-old">Purana tareeka</div>
            <div />
            <div className="nfc-cmp-new">Knectaa One-Tap ID</div>
          </div>
          {COMPARE_ROWS.map(([oldWay, newWay]) => (
            <div className="nfc-cmp-row" key={oldWay}>
              <div className="nfc-cmp-old">{oldWay}</div>
              <div className="nfc-cmp-arrow">→</div>
              <div className="nfc-cmp-new">{newWay}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- One-tap demo (pure CSS animation) ---------------- */
export function TapDemo() {
  return (
    <section className="nfc-section-pad nfc-tap" id="tap">
      <div className="nfc-wrap">
        <div className="nfc-section-head nfc-reveal">
          <span className="nfc-section-tag">One Tap Connect</span>
          <h2>Card Phone Ke Paas Laao. Bas.</h2>
          <p>Koi app nahi, koi login nahi. Card tap hote hi phone mein student ka profile khul jaata hai.</p>
        </div>

        <div className="nfc-tap-stage" aria-hidden="true">
          <div className="nfc-tap-ring" /><div className="nfc-tap-ring nfc-r2" /><div className="nfc-tap-ring nfc-r3" />
          <div className="nfc-tap-card">
            <IdCard showBack={false} />
          </div>
          <div className="nfc-phone">
            <div className="nfc-p-screen">
              <div className="nfc-p-idle">
                <div className="nfc-nfc-big">📶</div>
                <b>Tap ka intezaar…</b>
                <span>Card ko phone ke peeche laao</span>
              </div>
              <div className="nfc-p-toast">✅ Attendance marked · 08:02</div>
              <div className="nfc-p-profile">
                <div className="nfc-p-url">knectaa.com/vc/aarav-deshmukh</div>
                <div className="nfc-p-hero">
                  <div className="nfc-av"><Avatar /></div>
                  <b>Aarav Deshmukh</b>
                  <span>Class X – B · SPS-0482</span>
                </div>
                <div className="nfc-p-rows">
                  <div className="nfc-p-row"><div><small>BLOOD GROUP</small><b>Emergency info</b></div><span className="nfc-tag">B+</span></div>
                  <div className="nfc-p-row"><div><small>GUARDIAN</small><b>98XXXXXXXX</b></div><span>📞</span></div>
                  <div className="nfc-p-row"><div><small>SCHOOL HELPLINE</small><b>0712-XXXXXXX</b></div><span>☎️</span></div>
                </div>
                <div className="nfc-p-actions">
                  <div className="nfc-p-btn nfc-a">💾 Contact Save Karo</div>
                  <div className="nfc-p-btn nfc-b">📞 Guardian Ko Call</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="nfc-tap-steps nfc-reveal">
          {TAP_STEPS.map(([n, t]) => (
            <span className="nfc-chip" key={n}><b>{n}</b> {t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Use cases ---------------- */
export function UseCases() {
  return (
    <section className="nfc-section-pad nfc-usecases" id="usecases">
      <div className="nfc-wrap">
        <div className="nfc-section-head nfc-reveal">
          <span className="nfc-section-tag" style={{ color: "var(--color-accent-primary)" }}>Ek Card, Aath Kaam</span>
          <h2 style={{ color: "var(--color-text-on-light)" }}>Roz Ki Zindagi Aasan</h2>
          <p>Attendance toh shuruaat hai. Wahi card school ke har hisse mein kaam aata hai.</p>
        </div>
        <div className="nfc-uc-grid">
          {USE_CASES.map((u) => (
            <div className="nfc-uc nfc-reveal" key={u.title} style={u.delay ? vars({ "--d": u.delay }) : undefined}>
              <div className="nfc-uc-in">
                <span className="nfc-uc-arrow">↗</span>
                <div className="nfc-uc-ico">{u.ico}</div>
                <span className="nfc-uc-tag">{u.tag}</span>
                <h3>{u.title}</h3>
                <p>{u.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="nfc-orgs nfc-reveal">
          <span className="nfc-label">Inke liye bhi</span>
          {ORGS.map((o) => <span className="nfc-o" key={o}>{o}</span>)}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Privacy ---------------- */
export function Privacy() {
  return (
    <section className="nfc-section-pad nfc-privacy" id="privacy">
      <div className="nfc-wrap">
        <div className="nfc-section-head nfc-reveal">
          <span className="nfc-section-tag" style={{ color: "var(--color-accent-tertiary)" }}>Privacy First</span>
          <h2>Kaun Kya Dekhega, Aap Tay Karo</h2>
          <p>Bachchon ki jaankari sensitive hoti hai. Isliye tap karne wale ke hisaab se alag-alag level ka access rakha ja sakta hai.</p>
        </div>
        <div className="nfc-priv-grid">
          {PRIVACY_LEVELS.map((p) => (
            <div
              className="nfc-priv nfc-reveal"
              key={p.title}
              style={vars({ "--c": p.color, ...(p.delay ? { "--d": p.delay } : {}) })}
            >
              <span className="nfc-lv">{p.level}</span>
              <h3>{p.title}</h3>
              <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Specs ---------------- */
export function Specs() {
  return (
    <section className="nfc-section-pad nfc-specs" id="specs">
      <div className="nfc-wrap">
        <div className="nfc-section-head nfc-reveal">
          <span className="nfc-section-tag">Physical Card</span>
          <h2>Chhota Size, Poora Dum</h2>
          <p>Wallet ya ID holder mein aaraam se aane wala standard size, vertical layout ke saath.</p>
        </div>
        <div className="nfc-spec-grid">
          <div className="nfc-dim nfc-reveal" aria-label="Card dimensions 54 by 85.6 millimetres">
            <div className="nfc-dim-h" /><div className="nfc-dim-v" />
            <span className="nfc-dim-lbl nfc-h">54 mm</span>
            <span className="nfc-dim-lbl nfc-v">85.6 mm</span>
            <div className="nfc-dim-card">
              <i className="nfc-dim-slot" />
              <div className="nfc-ch" />
              NFC CHIP<br />VERTICAL
            </div>
          </div>
          <div className="nfc-spec-table nfc-reveal" style={vars({ "--d": ".1s" })}>
            {SPECS.map(([label, text]) => (
              <div className="nfc-spec-row" key={label}><span>{label}</span><b>{text}</b></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- How it works ---------------- */
export function How() {
  return (
    <section className="nfc-section-pad nfc-how" id="how">
      <div className="nfc-wrap">
        <div className="nfc-section-head nfc-reveal">
          <span className="nfc-section-tag">Kaise Shuru Karein</span>
          <h2>School Mein Lagana Bhi Aasan</h2>
          <p>Aapko bas student ki list deni hai. Baaki hum sambhalte hain.</p>
        </div>
        <div className="nfc-how-grid">
          {HOW_STEPS.map((s) => (
            <div className="nfc-how-step nfc-reveal" key={s.num} style={s.delay ? vars({ "--d": s.delay }) : undefined}>
              <div className="nfc-how-num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */
export function Cta() {
  return (
    <section className="nfc-cta" id="contact">
      <div className="nfc-wrap">
        <div className="nfc-neon nfc-reveal">ONE TAP ID</div>
        <h2 className="nfc-reveal">Apne School Ka ID Card <span>Smart</span> Banao</h2>
        <p className="nfc-reveal">Free demo aur sample card ke liye baat karo. Hum aapke school ke hisaab se design aur setup samjha denge.</p>
        <div className="nfc-cta-btns nfc-reveal">
          <a href={WA_DEMO_URL} className="nfc-btn nfc-btn-primary">WhatsApp Pe Baat Karo</a>
          <a href={`mailto:${EMAIL}?subject=NFC%20ID%20Card%20Demo`} className="nfc-btn nfc-btn-ghost">Email Bhejo</a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer>
      <div className="nfc-wrap">
        <div className="nfc-foot-grid">
          <div>
            <a href={SITE_URL} className="nfc-logo">knect<span>aa</span></a>
            <p>Local dukaano ke liye digital pehchaan — NFC card, standee, QR aur poora online pracharo, ek hi jagah par.</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {FOOTER_SERVICES.map((s) => (
                <li key={s.label}><a href={s.href}>{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>{EMAIL}</li>
              <li>9225193354</li>
              <li>Nagpur, Maharashtra</li>
            </ul>
          </div>
        </div>
        <div className="nfc-foot-bottom">
          <span>© 2026 Knectaa. Sab rights reserved.</span>
          <span className="nfc-mono">MADE FOR LOCAL DUKAANDAAR ❤</span>
        </div>
      </div>
    </footer>
  );
}