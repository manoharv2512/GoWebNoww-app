import type { DemoRequest } from "@prisma/client";
import type { DemoRequestDto } from "@gowebnow/shared";

export function toDemoRequestDto(record: DemoRequest): DemoRequestDto {
  return {
    id: record.id,
    name: record.name,
    businessName: record.businessName,
    phone: record.phone,
    businessType: record.businessType,
    plan: record.plan,
    billingCycle: record.billingCycle,
    source: record.source,
    status: record.status,
    notes: record.notes,
    createdAt: record.createdAt.toISOString(),
    updatedAt: record.updatedAt.toISOString(),
  };
}
