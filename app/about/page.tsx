import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";
import { brandConfig } from "@/lib/config/brand";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about EXYLET, an independent web design and development studio focused on thoughtful digital experiences.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${brandConfig.name}`,
    description:
      "Learn about EXYLET, an independent web design and development studio focused on thoughtful digital experiences.",
    url: "/about",
    images: [{ url: brandConfig.logo.src, alt: brandConfig.logo.alt }],
  },
};

export default function AboutPage() {
  return <RoutePlaceholder title="About" routePath="/about" />;
}
