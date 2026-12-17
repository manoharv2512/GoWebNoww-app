import type {
  CreateDemoRequestInput,
  UpdateDemoRequestInput,
} from "@gowebnow/shared";
import { HttpError } from "../../lib/httpError.js";
import { prisma } from "../../lib/prisma.js";
import { toDemoRequestDto } from "./demoRequest.mapper.js";

export async function createDemoRequest(input: CreateDemoRequestInput) {
  const record = await prisma.demoRequest.create({
    data: {
      name: input.name,
      businessName: input.businessName,
      phone: input.phone,
      businessType: input.businessType,
      plan: input.plan || null,
      billingCycle: input.billingCycle ?? null,
      source: input.source || "home-demo-modal",
    },
  });

  return toDemoRequestDto(record);
}

export async function listDemoRequests() {
  const records = await prisma.demoRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  return records.map(toDemoRequestDto);
}

export async function getDemoRequest(id: string) {
  const record = await prisma.demoRequest.findUnique({ where: { id } });

  if (!record) {
    throw new HttpError(404, "Demo request not found");
  }

  return toDemoRequestDto(record);
}

export async function updateDemoRequest(
  id: string,
  input: UpdateDemoRequestInput,
) {
  await getDemoRequest(id);

  const record = await prisma.demoRequest.update({
    where: { id },
    data: {
      status: input.status,
      notes: input.notes === undefined ? undefined : input.notes,
    },
  });

  return toDemoRequestDto(record);
}

export async function deleteDemoRequest(id: string) {
  await getDemoRequest(id);
  await prisma.demoRequest.delete({ where: { id } });
}
