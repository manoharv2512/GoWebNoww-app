import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { env } from "../src/config/env.js";
import { DEFAULT_FAQS, DEFAULT_PRICING_PLANS } from "../src/features/home/home.defaults.js";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 12);

  await prisma.user.upsert({
    where: { email: env.ADMIN_EMAIL },
    update: { passwordHash, role: "ADMIN" },
    create: {
      email: env.ADMIN_EMAIL,
      passwordHash,
      role: "ADMIN",
    },
  });

  for (const [index, plan] of DEFAULT_PRICING_PLANS.entries()) {
    await prisma.pricingPlan.upsert({
      where: { name: plan.name },
      update: {
        tagline: plan.tagline,
        monthly: plan.monthly,
        annual: plan.annual,
        featured: Boolean(plan.featured),
        features: plan.features,
        sortOrder: index + 1,
        active: true,
      },
      create: {
        name: plan.name,
        tagline: plan.tagline,
        monthly: plan.monthly,
        annual: plan.annual,
        featured: Boolean(plan.featured),
        features: plan.features,
        sortOrder: index + 1,
        active: true,
      },
    });
  }

  const existingFaqs = await prisma.faqItem.count();
  if (existingFaqs === 0) {
    await prisma.faqItem.createMany({
      data: DEFAULT_FAQS.map((faq, index) => ({
        question: faq.question,
        answer: faq.answer,
        sortOrder: index + 1,
        active: true,
      })),
    });
  }

  console.log(`Seeded admin (${env.ADMIN_EMAIL}), pricing plans, and FAQs.`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
