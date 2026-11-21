import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const createTemplateSchema = z.object({
  title: z.string().min(2).max(100),
  slug: z
    .string()
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens")
    .optional(),
  tier: z.enum(["regular", "standard", "premium"]).default("standard"),
  category: z.string().min(2).max(40),
  priceBdt: z.coerce.number().int().min(100).max(500000),
  descriptionBn: z.string().min(2).max(300),
  descriptionEn: z.string().min(2).max(300).optional(),
  featuresBn: z.array(z.string()).default(["২৪ ঘণ্টায় ডেলিভারি", "মোবাইল রেসপন্সিভ"]),
  featuresEn: z.array(z.string()).default(["24h Delivery", "Mobile Responsive"]),
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#ff7a59"),
  gradientCss: z.string().max(200).optional(),
  featured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  demoUrl: z.string().url().optional().or(z.literal("")),
  thumbnailUrl: z.string().url().optional().or(z.literal("")),
  sourceHtml: z.string().max(500000).optional(),
});

export const updateTemplateSchema = createTemplateSchema.partial();

export const createOrderSchema = z.object({
  templateSlug: z.string().optional().or(z.literal("")),
  templateTitle: z.string().max(120).optional(),
  customerName: z.string().min(2, "Name is required").max(100),
  whatsappNumber: z
    .string()
    .min(8, "Valid WhatsApp number is required")
    .max(25),
  domainOption: z.string().max(100).default("Free Subdomain"),
  notes: z.string().max(2000).optional().or(z.literal("")),
  paymentMethod: z.enum(["bkash", "nagad", "rocket", "bank", "custom"]).optional(),
  paymentTrxId: z.string().max(80).optional().or(z.literal("")),
});

export const updateOrderSchema = z.object({
  status: z.enum(["pending", "in_progress", "review", "live", "cancelled"]).optional(),
  paymentStatus: z.enum(["unpaid", "advance_50", "paid"]).optional(),
  paymentMethod: z.string().max(40).optional(),
  paymentTrxId: z.string().max(80).optional(),
  amountBdt: z.coerce.number().int().min(0).optional(),
  notes: z.string().max(2000).optional(),
});

export const updateSettingsSchema = z.record(z.string().min(1).max(80), z.string().max(2000));

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || `template-${Date.now()}`;
}
