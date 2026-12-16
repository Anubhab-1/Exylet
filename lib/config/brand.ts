export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface DemoRoute {
  readonly slug: string;
  readonly title: string;
  readonly href: string;
}

export interface BrandConfig {
  readonly name: string;
  readonly legalName: string;
  readonly tagline: string;
  readonly description: string;
  readonly siteUrl: string;
  readonly logo: {
    readonly src: string;
    readonly alt: string;
  };
  readonly colors: {
    readonly warmIvory: string;
    readonly softBeige: string;
    readonly exyletOrange: string;
    readonly brickRed: string;
    readonly charcoal: string;
    readonly white: string;
  };
  readonly contact: {
    readonly email: string;
    readonly location: string;
  };
  readonly navigation: readonly NavItem[];
  readonly primaryCta: NavItem;
  readonly demoRoutes: readonly DemoRoute[];
}

/**
 * Central brand configuration for EXYLET.
 * Update placeholder fields here as confirmed studio details become available.
 */
export const brandConfig: BrandConfig = {
  name: "EXYLET",
  legalName: "EXYLET",
  tagline: "Website Development Studio",
  description:
    "EXYLET is an independent web design and development studio crafting thoughtful websites that help businesses make a stronger first impression.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://exylet.example",
  logo: {
    src: "/logo/logo.jpeg",
    alt: "EXYLET studio logo",
  },
  colors: {
    warmIvory: "#FAF7F1",
    softBeige: "#EEE8DC",
    exyletOrange: "#E9A15F",
    brickRed: "#D73525",
    charcoal: "#292723",
    white: "#FFFFFF",
  },
  contact: {
    email: "hello@exylet.example",
    location: "Studio location pending",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/#work" },
    { label: "Contact", href: "/contact" },
  ],
  primaryCta: {
    label: "Let's Talk",
    href: "/contact",
  },
  demoRoutes: [
    { slug: "cafe", title: "Cafe", href: "/demos/cafe" },
    { slug: "restaurant", title: "Restaurant", href: "/demos/restaurant" },
    { slug: "bookstore", title: "Bookstore", href: "/demos/bookstore" },
    { slug: "brewery", title: "Brewery", href: "/demos/brewery" },
    { slug: "construction", title: "Construction", href: "/demos/construction" },
  ],
} as const;
