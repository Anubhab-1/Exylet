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
  readonly submissionNotice: {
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
  submissionNotice: {
    title: "Inquiry validated (Preview Mode)",
    message:
      "Your inquiry passed validation. Email delivery is not connected yet — configure an API endpoint or form handler in the submission configuration before launch.",
  },
} as const;
