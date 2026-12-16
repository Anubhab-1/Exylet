export type WorkCardSize = "feature" | "compact" | "medium" | "wide";
export type WorkCardTone = "ivory" | "beige" | "charcoal" | "white";

export interface WorkConcept {
  readonly id: string;
  readonly number: string;
  readonly category: string;
  readonly brand: string;
  readonly description: string;
  readonly href: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly size: WorkCardSize;
  readonly tone: WorkCardTone;
}

export interface WorkSectionData {
  readonly eyebrow: string;
  readonly heading: string;
  readonly supportingText: string;
  readonly exploreLabel: string;
  readonly concepts: readonly WorkConcept[];
}

export const workData: WorkSectionData = {
  eyebrow: "SELECTED CONCEPTS",
  heading:
    "Different businesses. Different stories. One thoughtful approach to the web.",
  supportingText:
    "Explore a few of the digital experiences we can create for businesses across different industries.",
  exploreLabel: "Explore Demo",
  concepts: [
    {
      id: "cafe",
      number: "01",
      category: "Cafe & Roastery",
      brand: "Solstice Roasters",
      description:
        "An inviting digital home for a neighbourhood coffee house.",
      href: "/demos/cafe",
      imageSrc: "/demos/cafe-preview.jpg",
      imageAlt:
        "Warm sunlit interior of Solstice Roasters cafe with wooden tables and pour-over coffee",
      size: "feature",
      tone: "beige",
    },
    {
      id: "restaurant",
      number: "02",
      category: "Dining & Hospitality",
      brand: "Osteria Campo",
      description:
        "A refined dining experience with an appetite for good design.",
      href: "/demos/restaurant",
      imageSrc: "/demos/restaurant-preview.jpg",
      imageAlt:
        "Candlelit dining table at Osteria Campo with handmade ceramic plates and artisan bread",
      size: "compact",
      tone: "charcoal",
    },
    {
      id: "bookstore",
      number: "03",
      category: "Independent Retail",
      brand: "Alder & Page",
      description:
        "A thoughtful online space for readers and literary discovery.",
      href: "/demos/bookstore",
      imageSrc: "/demos/bookstore-preview.jpg",
      imageAlt:
        "Oak bookshelves and curated art books inside Alder & Page bookstore",
      size: "medium",
      tone: "white",
    },
    {
      id: "brewery",
      number: "04",
      category: "Craft Beverage",
      brand: "Foundry Brewing Co.",
      description:
        "A bold digital identity for an independent craft brewery.",
      href: "/demos/brewery",
      imageSrc: "/demos/brewery-preview.jpg",
      imageAlt:
        "Copper brewing tanks and amber craft beer at Foundry Brewing Co. taproom",
      size: "medium",
      tone: "beige",
    },
    {
      id: "construction",
      number: "05",
      category: "Architecture & Build",
      brand: "Form & Frame",
      description:
        "A confident digital presence for a modern construction company.",
      href: "/demos/construction",
      imageSrc: "/demos/construction-preview.jpg",
      imageAlt:
        "Modern concrete, timber, and steel architectural structure by Form & Frame",
      size: "wide",
      tone: "ivory",
    },
  ],
} as const;
