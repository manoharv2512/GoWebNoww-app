import type { FaqItemDto } from "@gowebnow/shared";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandTelegram,
  IconBrandWhatsapp,
  IconLocation,
  IconMail,
  IconPhone,
  IconPlus,
} from "@tabler/icons-react";
import { useState } from "react";
import { useLanguage } from "../../../localization";
import { Flex, List, Stack } from "@mantine/core";
import { useCursorFollow } from "../../../hooks/useCursorFollow";
import { SectionTag } from "./SectionTag";

type Props = {
  onStart: () => void;
  newsletterDone: boolean;
  subscribing?: boolean;
  onSubscribe: (email: string) => Promise<boolean> | boolean;
  faqs?: FaqItemDto[];
  whatsappNumber?: string;
};

const defaultFaqs: FaqItemDto[] = [
  {
    question: "Kya smartphone chahiye?",
    answer:
      "Setup aur dashboard ke liye ek chahiye. Customer sirf apna phone tap ya QR scan karega — unhe kuch download karne ki zaroorat nahi.",
  },
  {
    question: "Agar meri dukaan mein GST nahi hai toh?",
    answer:
      "Koi baat nahi — mini-website, NFC card, QR codes aur WhatsApp automation sab bina GST ke kaam karte hain. UPI setup RBI/NPCI ke standard process se hota hai, hamari team aapko guide karegi.",
  },
  {
    question: "NFC card kis phone mein chalega?",
    answer:
      "Zyadatar NFC-enabled Android phones aur iPhone (XS aur usse naye) mein chalta hai — bina app ke, tap karte hi browser khud khul jaata hai.",
  },
  {
    question: "Setup mein kitna time lagta hai?",
    answer:
      "Mini-website aur QR codes usi din live ho sakte hain. NFC card aur standee 3-5 business days mein deliver ho jaate hain.",
  },
  {
    question: "Kya mera customer data safe hai?",
    answer:
      "Bilkul — aapke leads aur khata records sirf aapke dashboard mein dikhte hain, kabhi share ya sell nahi kiye jaate.",
  },
  {
    question: "Kya Hindi ya regional language mein mil sakta hai?",
    answer:
      "Aapki mini-website aur WhatsApp automation messages Hindi, English, ya aapki pasandeeda regional language mein set ho sakte hain.",
  },
];

export default function FAQFooter({
  onStart,
  newsletterDone,
  subscribing = false,
  onSubscribe,
  faqs,
  whatsappNumber,
}: Props) {
  const { strings } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const follow = useCursorFollow();
  const displayFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;
  const waNumber = whatsappNumber || "919225193354";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribing) return;
    const ok = await onSubscribe(email);
    if (ok) setEmail("");
  };

  return (
    <>
      <section className="section on-paper-dim" id="faq">
        <div className="container">
          <div className="section-head reveal-3d">
            <SectionTag>{strings.faqTag}</SectionTag>

            <h2>{strings.faqTitle}</h2>
          </div>
          <div className="faq-wrap reveal-3d">
            {displayFaqs.map((faq, i) => (
              <div className={`faq-item ${open === i ? "open" : ""}`} key={faq.question}>
                <button
                  className="faq-q"
                  onClick={() => setOpen(open === i ? null : i)}
                  {...follow}
                >
                  {faq.question}
                  <IconPlus />
                </button>
                <div className="faq-a">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-indigo final-cta" id="get-started">
        <div className="container">
          <h2>{strings.readyTitle}</h2>
          <p>{strings.readyDescription}</p>
          <div className="hero-ctas" style={{ justifyContent: "center" }}>
            <button className="btn btn-primary" onClick={onStart} {...follow}>
              <span>⚡</span> {strings.freeDemo}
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
        </div>
      </section>

      <footer className="on-indigo" id="contact">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Stack align="center">
                <h3 style={{ fontSize: "1.4rem", color: "#fff" }}>Knectaa</h3>
                <p>{strings.footerDescription}</p>
              </Stack>
              <div className="footer-social">
                <a
                  href="https://www.instagram.com/knectaa?stkn=eWZpNmpnenNlaDRk"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)",
                  }}
                >
                  <IconBrandInstagram />
                </a>
                <a
                  href="https://wa.me/919225193354"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  style={{
                    background: "#25D366",
                  }}
                >
                  <IconBrandWhatsapp />
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  style={{
                    background: "#0A66C2",
                  }}
                >
                  <IconBrandLinkedin />
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  style={{
                    background: "#1877F2",
                  }}
                >
                  <IconBrandFacebook />
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4>{strings.platform}</h4>
              <ul>
                <li>
                  <a href="#milega">Kya Milega</a>
                </li>
                <li>
                  <a href="#journey">Package Journey</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>{strings.contact}</h4>
              <List>
                <List.Item>
                  <Flex align={"center"}>
                    <IconLocation />
                    Nagpur, Maharashtra
                  </Flex>
                </List.Item>
                <List.Item>
                  <Flex align={"center"}>
                    <IconPhone /> +91 9225193354
                  </Flex>
                </List.Item>
                <List.Item>
                  <Flex align={"center"}>
                    <IconMail /> getinfoknectaa@gmail.com
                  </Flex>
                </List.Item>
              </List>
            </div>

            <div className="footer-col">
              <h4>{strings.stayInLoop}</h4>
              <p style={{ fontSize: ".85rem", opacity: 0.7 }}>
                {strings.updates}
              </p>
              {!newsletterDone ? (
                <form className="newsletter-form" onSubmit={submit}>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.currentTarget.value)}
                    type="email"
                    placeholder={strings.emailPlaceholder}
                    required
                  />
                  <button type="submit" aria-label="Subscribe" disabled={subscribing}>
                    <IconBrandTelegram />
                  </button>
                </form>
              ) : (
                <p className="newsletter-success">✓ {strings.subscribed}</p>
              )}
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Knectaa. {strings.allRights}</span>
            <span>Chhoti dukaan se high-end business tak.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
