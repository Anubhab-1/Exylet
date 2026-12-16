export interface HeroData {
  readonly eyebrow: string;
  readonly headlineLines: readonly {
    readonly text: string;
    readonly accent?: boolean;
  }[];
  readonly supportingCopy: string;
  readonly primaryCta: {
    readonly label: string;
    readonly href: string;
  };
  readonly secondaryCta: {
    readonly label: string;
    readonly href: string;
  };
  readonly availabilityLabel: string;
  readonly previews: {
    readonly cafe: {
      readonly brand: string;
      readonly domain: string;
      readonly eyebrow: string;
      readonly title: string;
      readonly subtitle: string;
      readonly cta: string;
      readonly imageSrc: string;
      readonly imageAlt: string;
    };
    readonly bookstore: {
      readonly brand: string;
      readonly eyebrow: string;
      readonly title: string;
      readonly editionLabel: string;
      readonly imageSrc: string;
      readonly imageAlt: string;
    };
    readonly restaurant: {
      readonly brand: string;
      readonly eyebrow: string;
      readonly title: string;
      readonly hours: string;
      readonly cta: string;
      readonly imageSrc: string;
      readonly imageAlt: string;
    };
  };
}

export const heroData: HeroData = {
  eyebrow: "INDEPENDENT WEB DESIGN STUDIO",
  headlineLines: [
    { text: "Your business deserves" },
    { text: "a website that works", accent: true },
    { text: "as hard as you do." },
  ],
  supportingCopy:
    "We design and build thoughtful websites that help businesses make a stronger first impression, connect with customers, and grow online.",
  primaryCta: {
    label: "Explore Our Work",
    href: "/#work",
  },
  secondaryCta: {
    label: "Let's Talk",
    href: "/contact",
  },
  availabilityLabel: "Open for new projects",
  previews: {
    cafe: {
      brand: "Solstice Roasters",
      domain: "solsticeroasters.co",
      eyebrow: "Small-Batch Coffee & Bakery",
      title: "Morning rituals, poured slowly.",
      subtitle: "Single-origin espresso & sourdough, baked before dawn.",
      cta: "View Menu",
      imageSrc: "/demos/cafe-preview.jpg",
      imageAlt: "Warm sunlit specialty cafe interior with pour-over coffee",
    },
    bookstore: {
      brand: "Alder & Page",
      eyebrow: "Independent Bookshop",
      title: "Curated print & quiet mornings.",
      editionLabel: "Autumn Reading List",
      imageSrc: "/demos/bookstore-preview.jpg",
      imageAlt: "Modern independent bookstore with oak shelves and art books",
    },
    restaurant: {
      brand: "Osteria Campo",
      eyebrow: "Seasonal Kitchen",
      title: "Wood-fired & local.",
      hours: "Tue–Sun · 17:30 – 22:30",
      cta: "Reserve a Table",
      imageSrc: "/demos/restaurant-preview.jpg",
      imageAlt: "Candlelit modern restaurant table with handmade ceramics",
    },
  },
} as const;
