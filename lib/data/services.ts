export interface ServiceItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface ServicesData {
  readonly eyebrow: string;
  readonly heading: string;
  readonly supportingText: string;
  readonly items: readonly ServiceItem[];
}

export const servicesData: ServicesData = {
  eyebrow: "WHAT WE DO",
  heading: "Everything your business needs to grow online.",
  supportingText:
    "From a first online presence to a complete digital storefront, we help turn ideas into useful web experiences.",
  items: [
    {
      number: "01",
      title: "Business Website Design & Development",
      description:
        "Professional websites that introduce your business and build credibility.",
    },
    {
      number: "02",
      title: "E-commerce Development",
      description:
        "Online storefronts designed to present products and support digital sales.",
    },
    {
      number: "03",
      title: "Landing Page Development",
      description:
        "Focused landing pages designed around a clear message and action.",
    },
    {
      number: "04",
      title: "Website Redesign",
      description:
        "Refresh outdated websites with a more modern and effective experience.",
    },
    {
      number: "05",
      title: "Basic SEO Optimization",
      description:
        "Foundational SEO practices to help search engines understand your website.",
    },
    {
      number: "06",
      title: "Website Maintenance & Support",
      description:
        "Ongoing updates, improvements and technical assistance.",
    },
  ],
} as const;
