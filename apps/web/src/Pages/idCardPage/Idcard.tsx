import { useId, type HTMLAttributes } from "react";
import { cx } from "./util";

/* ---- QR pattern: same deterministic 9×9 grid as the HTML version ---- */
const seeded = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
const QR_CELLS: boolean[] = Array.from({ length: 81 }, (_, i) => {
  const r = Math.floor(i / 9);
  const c = i % 9;
  const corner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
  return corner || seeded(i + 3) > 0.5;
});

/* ---- Student avatar (front photo has a white collar, phone version doesn't) ---- */
export function Avatar({ collar = false }: { collar?: boolean }) {
  return (
    <svg viewBox="0 0 100 120" aria-hidden="true">
      <rect width="100" height="120" fill="#b3a4ff" />
      <circle cx="50" cy="46" r="21" fill="#f3d2b8" />
      <path d="M29 44c0-17 12-25 22-25s20 8 20 25c-6-8-12-12-21-12s-15 4-21 12z" fill="#2a2147" />
      <path d="M8 120c2-26 18-38 42-38s40 12 42 38z" fill="#3b2d78" />
      {collar && <path d="M42 80l8 9 8-9" fill="#fff" />}
    </svg>
  );
}

/* ---- Card faces. `hl` = key of the field to highlight (used by the anatomy section) ---- */
export function CardFront({ hl }: { hl?: string }) {
  const on = (k: string) => hl === k && "nfc-hl";
  return (
    <>
      <i className={cx("nfc-slot", on("lanyard"))} data-f="lanyard" />
      <svg className="nfc-f-wm" viewBox="0 0 100 50" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle cx="50" cy="50" r="14" />
        <circle cx="50" cy="50" r="26" />
        <circle cx="50" cy="50" r="38" />
        <circle cx="50" cy="50" r="50" />
      </svg>
      <div className="nfc-f-wmlabel">NFC · TAP HERE</div>
      <div className="nfc-f-top">
        <div className="nfc-f-logo">SPS</div>
        <div className="nfc-f-school">
          <b>Sunrise Public School</b>
          <span>NAGPUR · CBSE</span>
        </div>
      </div>
      <div className="nfc-f-photo-wrap">
        <div className={cx("nfc-f-photo", on("photo"))} data-f="photo">
          <Avatar collar />
        </div>
      </div>
      <div className={cx("nfc-f-name", on("name"))} data-f="name">Aarav Deshmukh</div>
      <div className={cx("nfc-f-class", on("class"))} data-f="class">Class X – B</div>
      <div className="nfc-f-grid">
        <div className={on("roll") || undefined} data-f="roll"><small>ROLL / ADM. NO.</small><b>24 / SPS-0482</b></div>
        <div className={on("dob") || undefined} data-f="dob"><small>DATE OF BIRTH</small><b>14 Aug 2011</b></div>
      </div>
      <div className="nfc-f-foot">
        <span className="nfc-nfcbars"><i /><i /><i /></span>
        <span>Tap to connect</span>
        <em>powered by knectaa</em>
      </div>
    </>
  );
}

export function CardBack({ hl }: { hl?: string }) {
  const on = (k: string) => hl === k && "nfc-hl";
  return (
    <>
      <i className={cx("nfc-slot", on("lanyard"))} data-f="lanyard" />
      <div className="nfc-b-head">Emergency &amp; Contact <span>SPS-0482</span></div>
      <div className="nfc-b-body">
        <div className={cx("nfc-b-block", on("address"))} data-f="address">
          <small>RESIDENTIAL ADDRESS</small>
          <p>Plot 14, Shivaji Nagar,<br />Nagpur – 440010</p>
        </div>
        <div className={cx("nfc-b-block", on("emergency"))} data-f="emergency">
          <small>EMERGENCY CONTACT</small>
          <p>Father: 98XXXXXXXX<br />Transport desk: 97XXXXXXXX</p>
        </div>
        <div className="nfc-b-row">
          <div className={cx("nfc-blood", on("blood"))} data-f="blood"><small>BLOOD GROUP</small><b>B+</b></div>
          <div className={cx("nfc-b-block", on("medical"))} data-f="medical"><small>MEDICAL NOTE</small><p>Allergy: peanuts</p></div>
        </div>
        <div className="nfc-b-row">
          <div className={cx("nfc-qrbox", on("qr"))} data-f="qr">
            <div className="nfc-qrgrid">
              {QR_CELLS.map((filled, i) => (
                <i key={i} className={filled ? "nfc-on" : undefined} />
              ))}
            </div>
            <div className="nfc-barcode" />
          </div>
          <div className={cx("nfc-sign", on("sign"))} data-f="sign">
            <svg viewBox="0 0 80 30" aria-hidden="true">
              <path pathLength={1} d="M3 22C9 4 15 3 13 17S25 27 31 10 45 5 41 20 59 24 77 7" />
            </svg>
            <small>PRINCIPAL</small>
          </div>
        </div>
        <div className={cx("nfc-b-disc", on("disclaimer"))} data-f="disclaimer">
          Card mile toh kripya <b>school office</b> ko return karein.<br />
          Helpline: 0712-XXXXXXX · office@sunrise.edu
        </div>
      </div>
    </>
  );
}

/* ---- Lanyard ribbon. Gradient ids are unique per instance via useId ---- */
function Lanyard() {
  const uid = useId().replace(/:/g, "");
  const rb = `rb${uid}`;
  const mt = `mt${uid}`;
  const cl = `cl${uid}`;
  const cr = `cr${uid}`;
  const L = "30,0 58,0 130,172 118,172";
  const R = "202,0 230,0 142,172 130,172";
  const clip = "M123 186 V250 Q123 259 130 259 Q137 259 137 250 V186";

  return (
    <svg className="nfc-lanyard" viewBox="0 0 260 270" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={rb} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--lan-b)" }} />
          <stop offset=".5" style={{ stopColor: "var(--lan-a)" }} />
          <stop offset="1" style={{ stopColor: "var(--lan-b)" }} />
        </linearGradient>
        <linearGradient id={mt} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f6fd" />
          <stop offset=".45" stopColor="#9aa1b8" />
          <stop offset="1" stopColor="#e9ecf6" />
        </linearGradient>
        <clipPath id={cl}><polygon points={L} /></clipPath>
        <clipPath id={cr}><polygon points={R} /></clipPath>
      </defs>
      <polygon points={L} fill={`url(#${rb})`} />
      <polygon points={R} fill={`url(#${rb})`} />
      <g clipPath={`url(#${cl})`}>
        <text transform="translate(65.4 46) rotate(65.1)">KNECTAA • ONE TAP ID</text>
      </g>
      <g clipPath={`url(#${cr})`}>
        <text transform="translate(139.7 164) rotate(-65.1)">KNECTAA • ONE TAP ID</text>
      </g>
      <g fill="none" style={{ stroke: "var(--lan-text)" }} strokeWidth=".9" strokeDasharray="3 3" opacity=".5">
        <line x1="33" y1="0" x2="120" y2="172" />
        <line x1="55" y1="0" x2="128" y2="172" />
        <line x1="205" y1="0" x2="132" y2="172" />
        <line x1="227" y1="0" x2="140" y2="172" />
      </g>
      <g fill="none" stroke="rgba(255,255,255,.25)" strokeWidth=".8">
        <polygon points={L} />
        <polygon points={R} />
      </g>
      <rect x="116" y="166" width="28" height="22" rx="5" fill={`url(#${mt})`} />
      <rect x="116" y="166" width="28" height="22" rx="5" fill="none" stroke="rgba(20,23,43,.35)" strokeWidth=".8" />
      <line x1="120" y1="173" x2="140" y2="173" stroke="rgba(20,23,43,.28)" strokeWidth="1" />
      <line x1="120" y1="178" x2="140" y2="178" stroke="rgba(20,23,43,.28)" strokeWidth="1" />
      <path d={clip} fill="none" stroke={`url(#${mt})`} strokeWidth="4.6" strokeLinecap="round" />
      <path d={clip} fill="none" stroke="rgba(20,23,43,.3)" strokeWidth=".7" strokeLinecap="round" />
    </svg>
  );
}

/* ---- The flippable ID card ---- */
interface IdCardProps extends HTMLAttributes<HTMLDivElement> {
  lanyard?: boolean;   // show the ribbon above the card
  flipped?: boolean;   // show the back face
  lanHl?: boolean;     // glow the ribbon
  hl?: string;         // field key to highlight
  showBack?: boolean;  // render a back face at all (the tap demo is front-only)
}

export function IdCard({
  lanyard = false,
  flipped = false,
  lanHl = false,
  hl,
  showBack = true,
  className,
  ...rest
}: IdCardProps) {
  return (
    <div
      {...rest}
      className={cx("nfc-idcard", flipped && "nfc-flipped", lanHl && "nfc-lan-hl", className)}
    >
      {lanyard && <Lanyard />}
      <div className="nfc-flipper">
        <div className="nfc-face nfc-front-face">
          <CardFront hl={hl} />
        </div>
        {showBack && (
          <div className="nfc-face nfc-back-face">
            <CardBack hl={hl} />
          </div>
        )}
      </div>
    </div>
  );
}