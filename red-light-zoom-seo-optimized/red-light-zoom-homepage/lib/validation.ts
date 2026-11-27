import { z } from "zod";

const cleanText = (max: number) => z.string().trim().min(1).max(max);
const email = z.string().trim().email().max(254).transform((v) => v.toLowerCase());

export const contactSchema = z.object({
  name: cleanText(100), email, organization: z.string().trim().max(120).optional().default(""),
  topic: z.enum(["General enquiry", "Business management", "School management", "Partnership", "Other"]),
  message: cleanText(3000), website: z.string().optional().default(""),
});

export const bookingSchema = z.object({
  name: cleanText(100), email, organization: z.string().trim().max(120).optional().default(""),
  organizationType: z.enum(["Business", "School", "Both", "Other"]),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  preferredTime: z.enum(["Morning", "Afternoon", "No preference"]),
  notes: z.string().trim().max(1500).optional().default(""),
  website: z.string().optional().default(""),
}).refine((data) => {
  const [year, month, day] = data.preferredDate.split("-").map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  const isRealDate = parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
  return isRealDate && data.preferredDate >= new Date().toISOString().slice(0, 10);
}, {
  message: "Choose today or a future date.", path: ["preferredDate"],
});

export const newsletterSchema = z.object({
  email,
  consent: z.literal(true),
  website: z.string().optional().default(""),
});
