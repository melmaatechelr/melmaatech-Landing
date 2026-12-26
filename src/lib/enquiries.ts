import { z } from "zod";

export const phoneError = "Enter 10 to 15 digits. You can include a country code, spaces, parentheses or hyphens.";
export function validPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return /^\+?[\d ()-]+$/.test(value.trim()) && digits.length >= 10 && digits.length <= 15;
}

const phone = z.string().trim().max(30).refine(validPhone, phoneError);
const email = z.string().trim().email("Please enter a valid email address").max(200);
const name = z.string().trim().min(2, "Enter at least two characters").max(100);

export const applicationSchema = z.object({
  fullName: name, email, phone,
  position: z.string().min(1, "Please select a position"),
  experience: z.string().min(1, "Please select your experience level"),
  coverLetter: z.string().trim().min(50, "Cover letter must be at least 50 characters").max(3000),
  portfolio: z.string().trim().url("Please enter a valid portfolio URL").max(500)
    .regex(/^https?:\/\//i, "Use an http or https link").optional().or(z.literal("")),
});

export const contactSchema = z.object({
  name, email, phone,
  company: z.string().trim().max(150).optional(),
  subject: z.string().trim().min(5, "Subject must be at least 5 characters").max(150),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(3000),
  projectType: z.string().min(1, "Please select a project type"),
  budget: z.string().min(1, "Please select a budget range"),
});

export type Draft = {
  kind: "training" | "project" | "application";
  subject: string;
  body: string;
  email: string;
};

export function emailLink({ subject, body }: Draft) {
  return "mailto:support@melmaa.com?subject=" + encodeURIComponent(subject)
    + "&body=" + encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
}
