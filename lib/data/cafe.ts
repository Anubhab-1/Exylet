export type MenuCategory = "coffee" | "bakery";

export interface CafeMenuItem {
  readonly name: string;
  readonly price: string;
  readonly note: string;
  readonly category: MenuCategory;
}

export interface CafeExperienceItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export interface CafeGalleryItem {
  readonly id: string;
  readonly caption: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly spanClass: string;
}

export const cafeData = {
  brand: "SOLSTICE ROASTERS",
  tagline: "Small-Batch Coffee & Bakery",
  navLinks: [
    { label: "Home", href: "#cafe-home" },
    { label: "Our Story", href: "#cafe-story" },
    { label: "Menu", href: "#cafe-menu" },
    { label: "Experience", href: "#cafe-experience" },
    { label: "Visit Us", href: "#cafe-visit" },
  ],
  navCta: {
    label: "Find Your Coffee",
    href: "#cafe-menu",
  },
  hero: {
    eyebrow: "SMALL-BATCH COFFEE & BAKERY",
    headlineLines: ["Morning rituals,", "poured slowly."],
    supportingCopy:
      "Thoughtfully sourced coffee, freshly baked sourdough, and a little space to slow down. Welcome to Solstice.",
    primaryCta: { label: "Explore Our Menu", href: "#cafe-menu" },
    secondaryCta: { label: "Our Story", href: "#cafe-story" },
    imageSrc: "/demos/cafe-preview.jpg",
    imageAlt:
      "Warm sunlit specialty cafe interior at Solstice Roasters with oak tables and pour-over coffee",
  },
  story: {
    eyebrow: "A LITTLE ABOUT US",
    headline: "Good coffee. Honest ingredients. Unhurried moments.",
    paragraphs: [
      "Solstice Roasters began with a simple idea: a neighbourhood coffee house should feel like a quiet pause in the middle of a busy morning. We roast in small batches, partner with growers who care about soil and seasonality, and brew every cup to order.",
      "Beside the espresso bar, our bakers shape naturally leavened sourdough and laminate butter pastry before sunrise. Nothing is rushed here—just warm light, honest ingredients, and a table waiting whenever you need one.",
    ],
    imageSrc: "/demos/cafe/pour-over.jpg",
    imageAlt:
      "Barista pouring water from a gooseneck kettle into a ceramic coffee dripper",
  },
  menu: {
    eyebrow: "MADE WITH CARE",
    headline: "A few favourites.",
    subtitle:
      "Sample seasonal menu with fictional demo pricing. Prepared fresh throughout the day.",
    ctaLabel: "View Full Menu",
    coffee: [
      {
        name: "Solstice Espresso",
        price: "₹140",
        note: "Double shot of our seasonal single-origin house roast.",
        category: "coffee",
      },
      {
        name: "Flat White",
        price: "₹180",
        note: "Velvety micro-foam poured over a balanced double ristretto.",
        category: "coffee",
      },
      {
        name: "Honey Cinnamon Latte",
        price: "₹210",
        note: "Wildflower honey, warm Ceylon cinnamon, and steamed milk.",
        category: "coffee",
      },
      {
        name: "Classic Cappuccino",
        price: "₹170",
        note: "Rich espresso crowned with thick, textured dairy or oat foam.",
        category: "coffee",
      },
      {
        name: "Cold Brew",
        price: "₹190",
        note: "Steeped slowly for 18 hours for a clean, cocoa-forward finish.",
        category: "coffee",
      },
    ] satisfies readonly CafeMenuItem[],
    bakery: [
      {
        name: "Butter Croissant",
        price: "₹150",
        note: "Flaky, 27-layer pastry baked golden with cultured butter.",
        category: "bakery",
      },
      {
        name: "Sourdough Toast",
        price: "₹180",
        note: "Thick-cut country loaf served warm with whipped salted butter.",
        category: "bakery",
      },
      {
        name: "Almond Danish",
        price: "₹170",
        note: "Crisp laminated pastry filled with toasted almond frangipane.",
        category: "bakery",
      },
    ] satisfies readonly CafeMenuItem[],
    featureImages: {
      coffee: {
        src: "/demos/cafe/espresso-art.jpg",
        alt: "Speckled ceramic cup with latte art beside an espresso shot",
      },
      bakery: {
        src: "/demos/cafe/pastries.jpg",
        alt: "Fresh butter croissants, sourdough toast, and almond danish on ceramic plates",
      },
    },
  },
  experience: {
    eyebrow: "THE SOLSTICE WAY",
    headline: "More than your everyday coffee stop.",
    items: [
      {
        number: "01",
        title: "Coffee, made thoughtfully.",
        description:
          "Every roast profile is dialed in each morning for sweetness, clarity, and warmth—whether you take a quick espresso or linger over a pour-over.",
        imageSrc: "/demos/cafe/pour-over.jpg",
        imageAlt: "Pour-over coffee preparation in warm morning sunlight",
      },
      {
        number: "02",
        title: "Fresh from the oven.",
        description:
          "Our pastry counter is stocked in small waves from 7:30 AM, pairing naturally fermented loaves with crisp, golden viennoiserie.",
        imageSrc: "/demos/cafe/pastries.jpg",
        imageAlt: "Freshly baked croissants, sourdough, and danish pastries",
      },
      {
        number: "03",
        title: "A space to slow down.",
        description:
          "Warm timber tables, soft morning light, and unhurried acoustics designed for quiet reading, conversation, or a calm start to the day.",
        imageSrc: "/demos/cafe/atmosphere.jpg",
        imageAlt: "Guests enjoying coffee in a sunlit wooden cafe interior",
      },
    ] satisfies readonly CafeExperienceItem[],
  },
  gallery: {
    eyebrow: "INSIDE SOLSTICE",
    headline: "Moments from the bar and table.",
    items: [
      {
        id: "interior",
        caption: "Morning light across the main room",
        imageSrc: "/demos/cafe-preview.jpg",
        imageAlt: "Solstice Roasters sunlit cafe interior",
        spanClass: "md:col-span-7 aspect-[16/10]",
      },
      {
        id: "pour-over",
        caption: "Slow pour-over service",
        imageSrc: "/demos/cafe/pour-over.jpg",
        imageAlt: "Hand-poured coffee preparation at the bar",
        spanClass: "md:col-span-5 aspect-[4/3] md:aspect-auto",
      },
      {
        id: "latte-art",
        caption: "Espresso & textured milk",
        imageSrc: "/demos/cafe/espresso-art.jpg",
        imageAlt: "Latte art in a ceramic cup",
        spanClass: "md:col-span-4 aspect-[4/3]",
      },
      {
        id: "pastries",
        caption: "From the morning bake",
        imageSrc: "/demos/cafe/pastries.jpg",
        imageAlt: "Freshly baked croissants and sourdough",
        spanClass: "md:col-span-4 aspect-[4/3]",
      },
      {
        id: "beans",
        caption: "Small-batch roasted beans",
        imageSrc: "/demos/cafe/coffee-beans.jpg",
        imageAlt: "Roasted specialty coffee beans in ceramic scoop",
        spanClass: "md:col-span-4 aspect-[4/3]",
      },
      {
        id: "atmosphere",
        caption: "Unhurried afternoons",
        imageSrc: "/demos/cafe/atmosphere.jpg",
        imageAlt: "Guests enjoying coffee and conversation at wooden table",
        spanClass: "md:col-span-12 aspect-[16/7]",
      },
    ] satisfies readonly CafeGalleryItem[],
  },
  visit: {
    eyebrow: "VISIT US",
    headline: "Your table is waiting.",
    description:
      "Tucked into a quiet tree-lined lane in our fictional Kolkata neighbourhood, Solstice Roasters welcomes walk-ins all day for coffee, pastries, and a calm seat by the window.",
    locationLabel: "Sample Neighbourhood",
    locationValue: "Fictional Neighbourhood, Kolkata",
    hoursLabel: "Sample Opening Hours (Demo Info)",
    hours: [
      { days: "Monday – Friday", time: "7:30 AM – 8:00 PM" },
      { days: "Saturday – Sunday", time: "8:00 AM – 9:00 PM" },
    ],
    ctaLabel: "Plan Your Visit",
    mapPlaceholderNote:
      "Illustrative neighbourhood map placeholder — fictional demo location.",
  },
  footer: {
    description:
      "A fictional specialty coffee house and bakery crafted by EXYLET to demonstrate editorial hospitality web design.",
    instagramPlaceholder: "@solsticeroasters (Demo placeholder)",
    copyright: "© 2026 Solstice Roasters — Fictional Demo Concept by EXYLET.",
  },
} as const;
