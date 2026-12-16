export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface DemoRoute {
  readonly slug: string;
  readonly title: string;
  readonly href: string;
}

export interface SocialLink {
  readonly label: string;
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
    readonly email: string | null;
    readonly whatsapp: string | null;
    readonly whatsappHref: string | null;
    readonly location: string | null;
  };
  readonly socials: readonly SocialLink[];
  readonly navigation: readonly NavItem[];
  readonly primaryCta: NavItem;
  readonly demoRoutes: readonly DemoRoute[];
}

function resolveSiteUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredUrl) {
    return configuredUrl.replace(/\/+$/, "");
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "Missing required environment variable NEXT_PUBLIC_SITE_URL in production. Set NEXT_PUBLIC_SITE_URL to your canonical site URL (for example, https://exylet.com)."
    );
  }

  return "http://localhost:3000";
}

function normalizeOptionalEnv(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function formatWhatsAppHref(rawNumber: string | null): string | null {
  if (!rawNumber) return null;
  const digits = rawNumber.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

const contactEmail = normalizeOptionalEnv(
  process.env.NEXT_PUBLIC_CONTACT_EMAIL
);
const contactWhatsapp = normalizeOptionalEnv(process.env.NEXT_PUBLIC_WHATSAPP);
const contactLocation = normalizeOptionalEnv(process.env.NEXT_PUBLIC_LOCATION);

const socialEntries: readonly {
  readonly label: string;
  readonly rawHref: string | undefined;
}[] = [
  { label: "LinkedIn", rawHref: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN },
  { label: "Instagram", rawHref: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM },
  { label: "GitHub", rawHref: process.env.NEXT_PUBLIC_SOCIAL_GITHUB },
];

const socials: readonly SocialLink[] = socialEntries
  .map((entry) => ({
    label: entry.label,
    href: normalizeOptionalEnv(entry.rawHref),
  }))
  .filter((entry): entry is SocialLink => entry.href !== null);

/**
 * Central brand configuration for EXYLET.
 * Public contact details, canonical URL, and social links are driven by environment variables.
 */
export const brandConfig: BrandConfig = {
  name: "EXYLET",
  legalName: "EXYLET",
  tagline: "Website Development Studio",
  description:
    "EXYLET is an independent web design and development studio crafting thoughtful websites that help businesses make a stronger first impression.",
  siteUrl: resolveSiteUrl(),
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
    email: contactEmail,
    whatsapp: contactWhatsapp,
    whatsappHref: formatWhatsAppHref(contactWhatsapp),
    location: contactLocation,
  },
  socials,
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
