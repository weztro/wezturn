import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  phone: z.string().trim().min(5, "Please enter a valid phone number").max(40),
  businessName: z.string().trim().max(160),
  serviceRequired: z.string().trim().min(1, "Please select a service").max(120),
  budgetRange: z.string().trim().min(1, "Please select a budget range").max(80),
  projectDescription: z
    .string()
    .trim()
    .min(15, "Please provide at least 15 characters describing your project")
    .max(4000),
  preferredContactMethod: z.enum(["Email", "Phone", "WhatsApp"]),
  // Honeypot field for spam protection
  website: z.string().max(0, "Spam detected"),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid admin email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
