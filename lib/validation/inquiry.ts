import { contactData } from "@/lib/data/contact";

export interface ProjectInquiryPayload {
  readonly fullName: string;
  readonly email: string;
  readonly businessName: string;
  readonly category: string;
  readonly description: string;
  readonly website?: string;
}

export type InquiryField =
  | "fullName"
  | "email"
  | "businessName"
  | "category"
  | "description";

export type InquiryFieldErrors = Partial<Record<InquiryField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_CATEGORIES = new Set<string>(
  contactData.categories.map((item) => item.value)
);

/**
 * Validates project inquiry fields consistently on both client and server.
 */
export function validateInquiryPayload(
  values: ProjectInquiryPayload
): InquiryFieldErrors {
  const errors: InquiryFieldErrors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const businessName = values.businessName.trim();
  const category = values.category.trim();
  const description = values.description.trim();

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  } else if (fullName.length > 120) {
    errors.fullName = "Full name must be 120 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!businessName) {
    errors.businessName = "Please enter your business or project name.";
  } else if (businessName.length > 140) {
    errors.businessName = "Business name must be 140 characters or fewer.";
  }

  if (!category || !ALLOWED_CATEGORIES.has(category)) {
    errors.category = "Please select a valid website category.";
  }

  if (description.length < 15) {
    errors.description =
      "Please share a short summary (at least 15 characters).";
  } else if (description.length > 4000) {
    errors.description = "Project description must be 4000 characters or fewer.";
  }

  return errors;
}
