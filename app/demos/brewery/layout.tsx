import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import { DemoBanner } from "@/components/demos/demo-banner";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Foundry Brewing Co. — Independent Craft Brewery",
  description:
    "Independent craft brewing inspired by bold ideas, honest ingredients and the people who bring them together. Fictional brewery demo by EXYLET.",
  alternates: { canonical: "/demos/brewery" },
  openGraph: {
    title: "Foundry Brewing Co. — Independent Craft Brewery | EXYLET",
    description:
      "Independent craft brewing inspired by bold ideas, honest ingredients and the people who bring them together. Fictional brewery demo by EXYLET.",
    url: "/demos/brewery",
    images: [
      {
        url: "/demos/brewery/taproom.jpg",
        alt: "Foundry Brewing Co. taproom and copper vessels",
      },
    ],
  },
};

export default function BreweryDemoLayout({
  children,
}: LayoutProps<"/demos/brewery">) {
  return (
    <div
      className={`${barlowCondensed.variable} min-h-screen flex flex-col bg-[#171916] text-[#F1EBDD] font-sans`}
    >
      <DemoBanner />
      {children}
    </div>
  );
}
