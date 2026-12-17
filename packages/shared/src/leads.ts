import { z } from "zod";

export const LeadStatusSchema = z.enum(["NEW", "CONTACTED", "CLOSED"]);
export type LeadStatus = z.infer<typeof LeadStatusSchema>;

export const BillingCycleSchema = z.enum(["monthly", "annual"]);
export type BillingCycle = z.infer<typeof BillingCycleSchema>;

export const CreateDemoRequestSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  businessName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters")
    .max(160),
  phone: z
    .string()
    .trim()
    .transform((val) => val.replace(/\D/g, ""))
    .refine((val) => val.length >= 10 && val.length <= 15, {
      message: "Enter a valid 10-15 digit phone number",
    }),
  businessType: z.string().trim().min(2).max(120),
  plan: z.string().trim().max(60).optional().nullable(),
  billingCycle: BillingCycleSchema.optional().nullable(),
  source: z.string().trim().max(80).optional(),
});

export const UpdateDemoRequestSchema = z.object({
  status: LeadStatusSchema.optional(),
  notes: z.string().trim().max(1000).optional().nullable(),
});

export type CreateDemoRequestInput = z.infer<typeof CreateDemoRequestSchema>;
export type UpdateDemoRequestInput = z.infer<typeof UpdateDemoRequestSchema>;

export type DemoRequestDto = {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  businessType: string;
  plan: string | null;
  billingCycle: BillingCycle | null;
  source: string;
  status: LeadStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
};

export const SubscribeNewsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(180),
  source: z.string().trim().max(80).optional(),
});

export type SubscribeNewsletterInput = z.infer<typeof SubscribeNewsletterSchema>;

export type NewsletterSubscriberDto = {
  id: string;
  email: string;
  source: string;
  createdAt: string;
};

export const ContactLeadStatusSchema = LeadStatusSchema;
export type ContactLeadStatus = LeadStatus;

export const CreateContactLeadSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Enter a valid email address").max(180),
  phone: z.string().trim().min(7).max(30).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Message must be at least 5 characters").max(2000),
});

export const UpdateContactLeadSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  email: z.string().trim().email().max(180).optional(),
  phone: z.string().trim().min(7).max(30).optional().or(z.literal("")),
  message: z.string().trim().min(5).max(2000).optional(),
  status: ContactLeadStatusSchema.optional(),
});

export type CreateContactLeadInput = z.infer<typeof CreateContactLeadSchema>;
export type UpdateContactLeadInput = z.infer<typeof UpdateContactLeadSchema>;

export type ContactLead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: ContactLeadStatus;
  createdAt: string;
  updatedAt: string;
};
