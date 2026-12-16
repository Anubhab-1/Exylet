import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import { DemoBanner } from "@/components/demos/demo-banner";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alder & Page — Independent Bookshop & Literary Space",
  description:
    "A thoughtful collection of books, independent voices and little discoveries waiting between the pages. Fictional bookstore demo by EXYLET.",
  alternates: { canonical: "/demos/bookstore" },
  openGraph: {
    title: "Alder & Page — Independent Bookshop & Literary Space | EXYLET",
    description:
      "A thoughtful collection of books, independent voices and little discoveries waiting between the pages. Fictional bookstore demo by EXYLET.",
    url: "/demos/bookstore",
    images: [
      {
        url: "/demos/bookstore/shelves.jpg",
        alt: "Alder & Page oak bookshelves",
      },
    ],
  },
};

export default function BookstoreDemoLayout({
  children,
}: LayoutProps<"/demos/bookstore">) {
  return (
    <div
      className={`${playfair.variable} min-h-screen flex flex-col bg-[#F5F0E6] text-[#292720] font-sans`}
    >
      <DemoBanner />
      {children}
    </div>
  );
}
