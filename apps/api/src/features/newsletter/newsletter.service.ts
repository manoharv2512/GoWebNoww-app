import type {
  NewsletterSubscriberDto,
  SubscribeNewsletterInput,
} from "@gowebnow/shared";
import { HttpError } from "../../lib/httpError.js";
import { prisma } from "../../lib/prisma.js";

function toDto(record: {
  id: string;
  email: string;
  source: string;
  createdAt: Date;
}): NewsletterSubscriberDto {
  return {
    id: record.id,
    email: record.email,
    source: record.source,
    createdAt: record.createdAt.toISOString(),
  };
}

export async function subscribeNewsletter(input: SubscribeNewsletterInput) {
  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { email: input.email },
  });

  if (existing) {
    return {
      subscriber: toDto(existing),
      alreadySubscribed: true,
    };
  }

  const created = await prisma.newsletterSubscriber.create({
    data: {
      email: input.email,
      source: input.source || "home-footer",
    },
  });

  return {
    subscriber: toDto(created),
    alreadySubscribed: false,
  };
}

export async function listNewsletterSubscribers() {
  const rows = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });
  return rows.map(toDto);
}

export async function deleteNewsletterSubscriber(id: string) {
  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { id },
  });
  if (!existing) {
    throw new HttpError(404, "Subscriber not found");
  }
  await prisma.newsletterSubscriber.delete({ where: { id } });
}
