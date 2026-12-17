import type { HomeDataResponse, PricingPlanDto } from "@gowebnow/shared";
import { env } from "../../config/env.js";
import { prisma } from "../../lib/prisma.js";
import {
  DEFAULT_FAQS,
  DEFAULT_HOME_STATS,
  DEFAULT_PRICING_PLANS,
  DEFAULT_STORIES,
} from "./home.defaults.js";

function parseFeatures(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item));
  }
  return [];
}

export async function getHomeData(): Promise<HomeDataResponse> {
  try {
    const [plansRows, faqRows, demoCount] = await Promise.all([
      prisma.pricingPlan.findMany({
        where: { active: true },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.faqItem.findMany({
        where: { active: true },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.demoRequest.count(),
    ]);

    const plans: PricingPlanDto[] =
      plansRows.length > 0
        ? plansRows.map((plan) => ({
            name: plan.name,
            tagline: plan.tagline,
            monthly: plan.monthly,
            annual: plan.annual,
            featured: plan.featured,
            features: parseFeatures(plan.features),
          }))
        : DEFAULT_PRICING_PLANS;

    const faqs =
      faqRows.length > 0
        ? faqRows.map((faq) => ({
            question: faq.question,
            answer: faq.answer,
          }))
        : DEFAULT_FAQS;

    const totalShops = 100 + demoCount;
    const stats = [
      { value: `${totalShops}+`, label: "Dukaanein Judi" },
      ...DEFAULT_HOME_STATS.slice(1),
    ];

    return {
      stats,
      plans,
      faqs,
      stories: DEFAULT_STORIES,
      whatsappNumber: env.WHATSAPP_NUMBER,
      source: plansRows.length > 0 || faqRows.length > 0 ? "database" : "default",
    };
  } catch {
    return {
      stats: DEFAULT_HOME_STATS,
      plans: DEFAULT_PRICING_PLANS,
      faqs: DEFAULT_FAQS,
      stories: DEFAULT_STORIES,
      whatsappNumber: env.WHATSAPP_NUMBER,
      source: "default",
    };
  }
}
