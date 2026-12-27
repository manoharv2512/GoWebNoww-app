import type { BillingCycle, PricingPlanDto } from "@gowebnow/shared";
import {
  IconCheck,
  IconCrown,
  IconDiamond,
  IconFlame,
  IconRotate,
  IconSparkles,
} from "@tabler/icons-react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../../localization";
import { SectionTag } from "./SectionTag";

type Props = {
  onStart: (selection?: { plan: string; billingCycle: BillingCycle }) => void;
  plans?: PricingPlanDto[];
};

type DisplayPlan = {
  id: string;
  name: string;
  tagline: string;
  originalPrice: number;
  price: number;
  discountLabel: string;
  featured?: boolean;
  Icon: typeof IconSparkles;
  features: string[];
};

const planIcons: Record<string, typeof IconSparkles> = {
  silver: IconSparkles,
  gold: IconCrown,
  platinum: IconDiamond,
};

const defaultPlans: DisplayPlan[] = [
  {
    id: "silver",
    name: "Silver",
    tagline: "Online pehchaan banayein",
    originalPrice: 7320,
    price: 3660,
    discountLabel: "50% OFF",
    Icon: IconSparkles,
    features: [
      "Digital presence mini-website",
      "1 dynamic QR code",
      "Auto Google review requests",
      "Basic lead capture",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    tagline: "Pehchaan bhi, payment bhi",
    originalPrice: 12000,
    price: 5999,
    discountLabel: "50% OFF",
    featured: true,
    Icon: IconCrown,
    features: [
      "Everything in Silver",
      "Premium NFC business card",
      "WhatsApp business automation",
      "Smart lead capture & CRM",
      "UPI tap-to-pay via NFC card",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    tagline: "Poora shop OS",
    originalPrice: 19999,
    price: 9999,
    discountLabel: "50% OFF",
    Icon: IconDiamond,
    features: [
      "Everything in Gold",
      "Smart NFC standee & tap display",
      "Digital khata (udhar ledger)",
      "Social media marketing",
      "Priority support",
    ],
  },
];

function toDisplayPlan(plan: PricingPlanDto): DisplayPlan {
  const id = plan.name.toLowerCase().trim();
  const originalPrice = plan.monthly * 12;
  const price = plan.annual * 12;
  const discountPct =
    originalPrice > 0 && price < originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return {
    id,
    name: plan.name,
    tagline: plan.tagline,
    originalPrice,
    price,
    discountLabel: discountPct > 0 ? `${discountPct}% OFF` : "ANNUAL",
    featured: plan.featured,
    Icon: planIcons[id] ?? IconSparkles,
    features: plan.features,
  };
}

function AnimatedPrice({
  value,
  delay = 0,
}: {
  value: number;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const controls = animate(0, value, {
      duration: 1.05,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reducedMotion, value, delay]);

  return (
    <span ref={ref} className="price-num">
      ₹{display.toLocaleString("en-IN")}
    </span>
  );
}

export default function Pricing({ onStart, plans }: Props) {
  const { strings } = useLanguage();
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const displayPlans: DisplayPlan[] =
    plans && plans.length > 0 ? plans.map(toDisplayPlan) : defaultPlans;

  return (
    <section className="section on-paper pricing-section" id="pricing">
      <div className="container">
        <div className="section-head reveal-3d">
          <SectionTag>{strings.pricingTag}</SectionTag>

          <h2>{strings.pricingTitle}</h2>

          <p>{strings.pricingDescription}</p>
        </div>

        <motion.div
          className="pricing-offer-banner"
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="pricing-offer-icon" aria-hidden="true">
            <IconFlame size={15} />
          </span>
          <span>
            Limited-Time Launch Offer ·{" "}
            <strong>Flat 50% OFF on annual plans</strong>
          </span>
        </motion.div>

        <div className="pricing-grid">
          {displayPlans.map((plan, index) => {
            const isFlipped = !!flipped[plan.name];
            const savings = plan.originalPrice - plan.price;
            const perMonth = Math.round(plan.price / 12);
            const previewFeatures = plan.features.slice(0, 3);
            const extraCount = Math.max(
              0,
              plan.features.length - previewFeatures.length
            );
            const TierIcon = plan.Icon;

            return (
              <motion.div
                className={`flip-card plan-${plan.id} ${
                  plan.featured ? "featured" : ""
                }`}
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className={`flip-inner ${isFlipped ? "flipped" : ""}`}>
                  {/* FRONT */}
                  <div className="flip-front">
                    <span className="plan-accent-bar" aria-hidden="true" />
                    {plan.featured && (
                      <span className="price-badge">
                        <IconCrown size={13} aria-hidden="true" />
                        {strings.mostPopular}
                      </span>
                    )}

                    <div className="plan-header">
                      <span className="plan-icon" aria-hidden="true">
                        <TierIcon size={22} stroke={1.9} />
                      </span>
                      <div className="plan-header-text">
                        <h3>{plan.name}</h3>
                        <p className="price-tagline">{plan.tagline}</p>
                      </div>
                    </div>

                    <div className="price-block">
                      <div className="price-compare">
                        <span className="price-original">
                          ₹{plan.originalPrice.toLocaleString("en-IN")}
                          <motion.span
                            className="price-strike"
                            aria-hidden="true"
                            initial={{ scaleX: 0, y: "-50%", rotate: -8 }}
                            whileInView={{ scaleX: 1, y: "-50%", rotate: -8 }}
                            viewport={{ once: true, amount: 0.35 }}
                            transition={{
                              duration: 0.55,
                              delay: 0.28 + index * 0.12,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </span>

                        <motion.span
                          className="price-off-badge"
                          initial={{ opacity: 0, scale: 0.72, y: 4 }}
                          whileInView={{ opacity: 1, scale: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.35 }}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 20,
                            delay: 0.42 + index * 0.12,
                          }}
                        >
                          {plan.discountLabel}
                        </motion.span>
                      </div>

                      <div className="price-amount">
                        <AnimatedPrice
                          value={plan.price}
                          delay={index * 0.12}
                        />
                        <span className="price-period">/year</span>
                      </div>

                      <div className="price-meta-row">
                        <span className="price-per-month">
                          Just ₹{perMonth.toLocaleString("en-IN")}/month
                        </span>
                        <motion.span
                          className="price-savings"
                          initial={{ opacity: 0, y: 6 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.35 }}
                          transition={{
                            duration: 0.45,
                            delay: 0.55 + index * 0.12,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <span
                            className="price-savings-dot"
                            aria-hidden="true"
                          />
                          Save ₹{savings.toLocaleString("en-IN")}
                        </motion.span>
                      </div>
                    </div>

                    <ul className="price-preview">
                      {previewFeatures.map((feature) => (
                        <li key={feature}>
                          <span className="preview-check" aria-hidden="true">
                            <IconCheck size={14} stroke={2.6} />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                      {extraCount > 0 && (
                        <li className="preview-more">
                          + {extraCount} more{" "}
                          {extraCount === 1 ? "benefit" : "benefits"} inside
                        </li>
                      )}
                    </ul>

                    <button
                      type="button"
                      className={`flip-trigger flip-trigger-cta ${
                        plan.featured ? "is-featured" : ""
                      }`}
                      onClick={() =>
                        setFlipped((current) => ({
                          ...current,
                          [plan.name]: true,
                        }))
                      }
                    >
                      <span>{strings.seeBenefits}</span>
                      <IconRotate size={18} />
                    </button>
                  </div>

                  {/* BACK */}
                  <div className="flip-back">
                    <span className="plan-accent-bar" aria-hidden="true" />
                    <div className="plan-back-head">
                      <span className="plan-icon plan-icon-sm" aria-hidden="true">
                        <TierIcon size={18} stroke={2} />
                      </span>
                      <div>
                        <h4>
                          {plan.name} {strings.planBenefits}
                        </h4>
                        <p className="plan-back-price">
                          <span className="plan-back-old">
                            ₹{plan.originalPrice.toLocaleString("en-IN")}
                          </span>{" "}
                          <strong>
                            ₹{plan.price.toLocaleString("en-IN")}/year
                          </strong>
                        </p>
                      </div>
                    </div>

                    <ul className="price-features">
                      {plan.features.map((feature) => (
                        <li key={feature}>
                          <span className="preview-check" aria-hidden="true">
                            <IconCheck size={14} stroke={2.6} />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      className={`btn ${
                        plan.featured ? "btn-primary" : "btn-outline"
                      } btn-block`}
                      onClick={() =>
                        onStart({
                          plan: plan.name,
                          billingCycle: "annual",
                        })
                      }
                    >
                      {plan.name} {strings.choosePlan}
                    </button>

                    <button
                      type="button"
                      className="flip-trigger flip-back-btn"
                      onClick={() =>
                        setFlipped((current) => ({
                          ...current,
                          [plan.name]: false,
                        }))
                      }
                    >
                      ← {strings.back}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
