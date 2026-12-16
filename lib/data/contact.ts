export interface ContactCategoryOption {
  readonly value: string;
  readonly label: string;
}

export interface ContactData {
  readonly eyebrow: string;
  readonly heading: string;
  readonly supportingText: string;
  readonly submitLabel: string;
  readonly categories: readonly ContactCategoryOption[];
  readonly successNotice: {
    readonly title: string;
    readonly message: string;
  };
}

export const contactData: ContactData = {
  eyebrow: "START A PROJECT",
  heading: "Have an idea? Let's bring it online.",
  supportingText:
    "Tell us a little about your business and what you have in mind. Let's explore how we can build something useful together.",
  submitLabel: "Send Inquiry",
  categories: [
    { value: "business-website", label: "Business Website" },
    { value: "ecommerce", label: "E-commerce Storefront" },
    { value: "landing-page", label: "Landing Page" },
    { value: "redesign", label: "Website Redesign" },
    { value: "seo-maintenance", label: "SEO & Maintenance" },
    { value: "other", label: "Other / Not Sure Yet" },
  ],
  successNotice: {
    title: "Inquiry received",
    message:
      "Thank you for sharing your project brief. We'll review the details and reply to your email within 1–2 business days to schedule an intro conversation.",
  },
} as const;
