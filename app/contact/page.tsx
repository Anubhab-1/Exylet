import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/ui/route-placeholder";
import { brandConfig } from "@/lib/config/brand";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with EXYLET about your website design or development project.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${brandConfig.name}`,
    description:
      "Start a conversation with EXYLET about your website design or development project.",
    url: "/contact",
    images: [{ url: brandConfig.logo.src, alt: brandConfig.logo.alt }],
  },
};

export default function ContactPage() {
  return <RoutePlaceholder title="Contact" routePath="/contact" />;
}
