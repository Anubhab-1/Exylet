import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { DemoBanner } from "@/components/demos/demo-banner";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-arch",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Form & Frame — Architecture | Construction | Interior Design",
  description:
    "Thoughtful architecture, considered construction and spaces designed around the way people live and work. Fictional demo by EXYLET.",
  alternates: { canonical: "/demos/construction" },
  openGraph: {
    title: "Form & Frame — Architecture & Construction | EXYLET",
    description:
      "Thoughtful architecture, considered construction and spaces designed around the way people live and work. Fictional demo by EXYLET.",
    url: "/demos/construction",
    images: [
      {
        url: "/demos/construction/hero.jpg",
        alt: "Form & Frame modern architectural building",
      },
    ],
  },
};

export default function ConstructionDemoLayout({
  children,
}: LayoutProps<"/demos/construction">) {
  return (
    <div
      className={`${spaceGrotesk.variable} min-h-screen flex flex-col bg-[#F5F4EF] text-[#252824] font-sans`}
    >
      <DemoBanner />
      {children}
    </div>
  );
}
