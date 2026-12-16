import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { MotionProvider } from "@/components/animations/motion-provider";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { brandConfig } from "@/lib/config/brand";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.siteUrl),
  title: {
    default: `${brandConfig.name} — ${brandConfig.tagline}`,
    template: `%s | ${brandConfig.name}`,
  },
  description: brandConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: `${brandConfig.name} — ${brandConfig.tagline}`,
    description: brandConfig.description,
    url: "/",
    siteName: brandConfig.name,
    images: [
      {
        url: brandConfig.logo.src,
        alt: brandConfig.logo.alt,
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-ivory focus:outline-none focus:ring-2 focus:ring-exylet-orange"
          >
            Skip to main content
          </a>
          <Navbar />
          <div id="main-content" className="flex flex-1 flex-col">
            {children}
          </div>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
