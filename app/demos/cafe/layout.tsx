import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import { DemoBanner } from "@/components/demos/demo-banner";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Solstice Roasters — Small-Batch Coffee & Bakery",
  description:
    "Thoughtfully sourced coffee, freshly baked sourdough, and a little space to slow down. Fictional cafe demo by EXYLET.",
  alternates: { canonical: "/demos/cafe" },
  openGraph: {
    title: "Solstice Roasters — Small-Batch Coffee & Bakery | EXYLET",
    description:
      "Thoughtfully sourced coffee, freshly baked sourdough, and a little space to slow down. Fictional cafe demo by EXYLET.",
    url: "/demos/cafe",
    images: [
      {
        url: "/demos/cafe-preview.jpg",
        alt: "Solstice Roasters sunlit cafe interior",
      },
    ],
  },
};

export default function CafeDemoLayout({
  children,
}: LayoutProps<"/demos/cafe">) {
  return (
    <div
      className={`${playfair.variable} min-h-screen flex flex-col bg-[#F5F0E7] text-[#302820] font-sans`}
    >
      <DemoBanner />
      {children}
    </div>
  );
}
