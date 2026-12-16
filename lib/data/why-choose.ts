export interface WhyChooseItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface WhyChooseData {
  readonly eyebrow: string;
  readonly heading: string;
  readonly items: readonly WhyChooseItem[];
}

export const whyChooseData: WhyChooseData = {
  eyebrow: "WHY EXYLET",
  heading: "More than just a good-looking website.",
  items: [
    {
      number: "01",
      title: "Design with purpose",
      description:
        "Websites should look good, feel intuitive and communicate clearly.",
    },
    {
      number: "02",
      title: "Built around your business",
      description:
        "Every business has different goals. Its website should reflect them.",
    },
    {
      number: "03",
      title: "Modern technology",
      description:
        "Use modern development tools and reliable web standards.",
    },
    {
      number: "04",
      title: "Clear communication",
      description:
        "A collaborative process with straightforward communication.",
    },
  ],
} as const;
