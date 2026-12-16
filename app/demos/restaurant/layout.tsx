import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { DemoBanner } from "@/components/demos/demo-banner";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Osteria Campo — A little Italy, around the corner.",
  description:
    "An Italian table built around seasonal ingredients, familiar flavours and the pleasure of sharing a meal. Fictional restaurant demo by EXYLET.",
  alternates: { canonical: "/demos/restaurant" },
  openGraph: {
    title: "Osteria Campo — Italian Neighbourhood Restaurant | EXYLET",
    description:
      "An Italian table built around seasonal ingredients, familiar flavours and the pleasure of sharing a meal. Fictional restaurant demo by EXYLET.",
    url: "/demos/restaurant",
    images: [
      {
        url: "/demos/restaurant/interior.jpg",
        alt: "Osteria Campo candlelit dining room",
      },
    ],
  },
};

export default function RestaurantDemoLayout({
  children,
}: LayoutProps<"/demos/restaurant">) {
  return (
    <div
      className={`${cormorant.variable} min-h-screen flex flex-col bg-[#F7F3EB] text-[#2A211B] font-sans`}
    >
      <DemoBanner />
      {children}
    </div>
  );
}
