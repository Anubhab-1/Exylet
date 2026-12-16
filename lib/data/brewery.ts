export type BrewCategory = "All" | "Ales" | "Hoppy & Wheat" | "Dark";

export type BrewCanTone =
  | "copper"
  | "amber"
  | "obsidian"
  | "olive"
  | "cream"
  | "rust";

export interface BrewProduct {
  readonly id: string;
  readonly batch: string;
  readonly name: string;
  readonly style: string;
  readonly filterGroup: Exclude<BrewCategory, "All">;
  readonly abv: string;
  readonly priceInr: number;
  readonly description: string;
  readonly tastingNotes: string;
  readonly hops: string;
  readonly tone: BrewCanTone;
}

export interface BreweryJournalArticle {
  readonly id: string;
  readonly category: string;
  readonly headline: string;
  readonly description: string;
  readonly readTime: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly paragraphs: readonly string[];
}

export const breweryData = {
  brand: "FOUNDRY BREWING CO.",
  shortMark: "FOUNDRY",
  navLinks: [
    { label: "Our Story", href: "#foundry-story" },
    { label: "Our Brews", href: "#foundry-brews" },
    { label: "The Brewery", href: "#foundry-brewery" },
    { label: "Journal", href: "#foundry-journal" },
    { label: "Find Us", href: "#foundry-visit" },
  ],
  navCta: { label: "Explore Our Brews", href: "#foundry-brews" },
  hero: {
    batchBadge: "BATCH NO. 014 · SMALL-BATCH INDEPENDENT",
    headlineLines: ["MADE WITH CURIOSITY.", "BREWED WITH CHARACTER."],
    supportingCopy:
      "Independent craft brewing inspired by bold ideas, honest ingredients and the people who bring them together.",
    primaryCta: { label: "Explore Our Brews", href: "#foundry-brews" },
    secondaryCta: { label: "Discover Our Story", href: "#foundry-story" },
    imageSrc: "/demos/brewery/taproom.jpg",
    imageAlt:
      "Foundry Brewing Co. taproom interior with warm copper tanks and amber pours",
  },
  intro: {
    eyebrow: "OUR STORY",
    headline: "Good things take time. Great beer takes a little more.",
    paragraphs: [
      "Foundry Brewing Co. is an imagined independent brewhouse built around patience, raw grain, and unfiltered curiosity. We brew in small batches so every recipe has room to evolve from tank to tap.",
      "From roasted malts and aromatic hops to clean, crisp fermentation, every pour reflects our belief that industrial craft should feel honest, tactile, and shared.",
    ],
    pillars: [
      "Small-batch brewing",
      "Quality ingredients",
      "Experimental recipes",
      "Attention to detail",
    ],
    imageSrc: "/demos/brewery/pour.jpg",
    imageAlt: "Freshly poured craft beer with golden foam in taproom light",
  },
  brews: {
    eyebrow: "SMALL-BATCH RELEASES (FICTIONAL DEMO)",
    headline: "OUR BREWS",
    subtitle:
      "Six fictional sample releases with illustrative ABV and demo INR pricing. Portfolio showcase only — no alcohol sales.",
    categories: ["All", "Ales", "Hoppy & Wheat", "Dark"] as readonly BrewCategory[],
    items: [
      {
        id: "foundry-original",
        batch: "B-01",
        name: "Foundry Original",
        style: "Amber Ale",
        filterGroup: "Ales",
        abv: "5.2% ABV (Demo)",
        priceInr: 340,
        description:
          "Balanced caramel malt backbone with toasted biscuit warmth and a clean, dry finish.",
        tastingNotes: "Toasted caramel, warm crust, gentle herbal spice.",
        hops: "Cascade & Willamette",
        tone: "amber",
      },
      {
        id: "copper-trail",
        batch: "B-02",
        name: "Copper Trail",
        style: "Pale Ale",
        filterGroup: "Ales",
        abv: "5.0% ABV (Demo)",
        priceInr: 360,
        description:
          "Crisp, bright, and sessionable with resinous pine and subtle stone-fruit aroma.",
        tastingNotes: "Grapefruit pith, pine needle, crisp malt.",
        hops: "Centennial & Chinook",
        tone: "copper",
      },
      {
        id: "night-shift",
        batch: "B-03",
        name: "Night Shift",
        style: "Dark Stout",
        filterGroup: "Dark",
        abv: "5.8% ABV (Demo)",
        priceInr: 390,
        description:
          "Velvety dark stout brewed with roasted barley, dark cocoa nibs, and a smooth finish.",
        tastingNotes: "Dark chocolate, roasted espresso, oat cream.",
        hops: "Fuggle",
        tone: "obsidian",
      },
      {
        id: "citrus-circuit",
        batch: "B-04",
        name: "Citrus Circuit",
        style: "Wheat Beer",
        filterGroup: "Hoppy & Wheat",
        abv: "4.6% ABV (Demo)",
        priceInr: 330,
        description:
          "Unfiltered wheat beer layered with crushed coriander seed and bright tangerine peel.",
        tastingNotes: "Sweet orange peel, light clove, airy wheat.",
        hops: "Hallertau Blanc",
        tone: "cream",
      },
      {
        id: "wild-current",
        batch: "B-05",
        name: "Wild Current",
        style: "IPA",
        filterGroup: "Hoppy & Wheat",
        abv: "6.4% ABV (Demo)",
        priceInr: 420,
        description:
          "Dry-hopped IPA bursting with tropical citrus, passionfruit, and a firm, clean bitterness.",
        tastingNotes: "Mango zest, pine resin, bright bitterness.",
        hops: "Citra, Mosaic & Simcoe",
        tone: "olive",
      },
      {
        id: "slow-burn",
        batch: "B-06",
        name: "Slow Burn",
        style: "Red Ale",
        filterGroup: "Ales",
        abv: "5.4% ABV (Demo)",
        priceInr: 370,
        description:
          "Deep ruby ale with roasted malt complexity, dried fig character, and earthy balance.",
        tastingNotes: "Toffee, dried fig, earthy malt.",
        hops: "East Kent Goldings",
        tone: "rust",
      },
    ] satisfies readonly BrewProduct[],
  },
  philosophy: {
    eyebrow: "BREWING PHILOSOPHY",
    headline: "Curiosity is our favourite ingredient.",
    body: "Every batch begins as a question on the chalkboard: what happens when we pair toasted rye with bright citrus hops, or slow-condition a stout until it pours like silk? Experimentation keeps the brewhouse alive.",
    imageSrc: "/demos/brewery/copper-vats.jpg",
    imageAlt: "Industrial copper brewing vats inside Foundry Brewing Co.",
  },
  process: {
    eyebrow: "BEHIND THE BREW",
    headline: "FROM GRAIN TO GLASS.",
    steps: [
      {
        number: "01",
        title: "Select",
        description:
          "Source malted barley, wheat, and whole-cone hops with distinct seasonal character.",
      },
      {
        number: "02",
        title: "Create",
        description:
          "Draft experimental small-batch recipes balancing malt weight, yeast, and hop aroma.",
      },
      {
        number: "03",
        title: "Brew",
        description:
          "Mash, boil, and ferment slowly in temperature-controlled copper and steel vessels.",
      },
      {
        number: "04",
        title: "Refine",
        description:
          "Taste, cold-condition, and fine-tune every batch before it reaches the taproom.",
      },
    ],
  },
  breweryGallery: {
    eyebrow: "THE BREWERY",
    headline: "STEEL, COPPER & TAPROOM LIGHT.",
    items: [
      {
        id: "tanks",
        caption: "Stainless fermentation cellar",
        imageSrc: "/demos/brewery/tanks.jpg",
        imageAlt: "Large stainless steel fermentation tanks in the brewhouse",
        spanClass: "md:col-span-7 aspect-[16/10]",
      },
      {
        id: "copper",
        caption: "Copper mash & boil vessels",
        imageSrc: "/demos/brewery/copper-vats.jpg",
        imageAlt: "Industrial copper brewing vats",
        spanClass: "md:col-span-5 aspect-[4/3]",
      },
      {
        id: "taproom",
        caption: "Evening taproom atmosphere",
        imageSrc: "/demos/brewery/taproom.jpg",
        imageAlt: "Taproom counter with copper tanks behind",
        spanClass: "md:col-span-6 aspect-[16/10]",
      },
      {
        id: "pour",
        caption: "Fresh off the draft line",
        imageSrc: "/demos/brewery/pour.jpg",
        imageAlt: "Freshly poured craft beer in glass",
        spanClass: "md:col-span-6 aspect-[16/10]",
      },
    ],
  },
  journal: {
    eyebrow: "FOUNDRY JOURNAL",
    headline: "DISPATCHES FROM THE BREWHOUSE.",
    articles: [
      {
        id: "understanding-the-craft",
        category: "Craft",
        headline: "Understanding the Craft",
        description:
          "How four simple ingredients—water, malt, hops, and yeast—unlock endless flavour combinations.",
        readTime: "4 min read · Sample Article",
        imageSrc: "/demos/brewery/pour.jpg",
        imageAlt: "Fresh craft beer pour in glass",
        paragraphs: [
          "Craft brewing begins with respect for fundamentals. Water chemistry sets the stage, kilned malts bring colour and body, hops contribute bitterness and aroma, and yeast quietly transforms sweet wort into something lively.",
          "At Foundry Brewing Co., we treat each of those four elements as a dial we can tune deliberately for every small batch.",
        ],
      },
      {
        id: "inside-brewing-process",
        category: "Process",
        headline: "Inside the Brewing Process",
        description:
          "A look at mashing, boiling, fermentation, and why patience during conditioning matters most.",
        readTime: "5 min read · Sample Article",
        imageSrc: "/demos/brewery/tanks.jpg",
        imageAlt: "Fermentation tanks inside the brewhouse",
        paragraphs: [
          "Brew day is only the opening chapter. While mashing and boiling take a single day, fermentation and cold conditioning unfold over weeks of quiet monitoring.",
          "Giving a beer time to settle naturally produces cleaner aromatics and a smoother mouthfeel without shortcuts.",
        ],
      },
      {
        id: "new-batch-new-story",
        category: "Taproom",
        headline: "A New Batch, A New Story",
        description:
          "Why rotating seasonal taps keep our brewhouse curious and our taproom tables lively.",
        readTime: "3 min read · Sample Article",
        imageSrc: "/demos/brewery/taproom.jpg",
        imageAlt: "Foundry Brewing Co. taproom counter",
        paragraphs: [
          "Small-batch brewing lets us test ideas in real time—pairing roasted grains with local spices or trying a fresh hop harvest from a single lot.",
          "Each numbered batch on the board marks a moment in the brewhouse calendar, meant to be tasted together with neighbours and friends.",
        ],
      },
    ] satisfies readonly BreweryJournalArticle[],
  },
  visit: {
    eyebrow: "VISIT THE BREWERY",
    headline: "PULL UP A STOOL.",
    description:
      "Foundry Brewing Co. is a fictional demonstration brewery set in a sample industrial warehouse district in Kolkata. All details below are illustrative demo content.",
    locationLabel: "Fictional Sample Venue",
    locationValue: "Sample Warehouse Lane, East Kolkata (Demo Location)",
    hoursLabel: "Sample Taproom Hours (Demo Info)",
    hours: [
      { days: "Wednesday – Friday", time: "4:00 PM – 11:00 PM" },
      { days: "Saturday – Sunday", time: "1:00 PM – 11:30 PM" },
      { days: "Monday – Tuesday", time: "Brewing & Maintenance" },
    ],
    contactPlaceholder: "taproom@foundry-demo.example (Placeholder)",
    mapNote: "Illustrative map placeholder — fictional demo venue.",
  },
  footer: {
    statement:
      "A fictional independent craft brewery concept designed by EXYLET to showcase bold industrial web direction.",
    socialPlaceholders: [
      "Instagram (Demo placeholder)",
      "Untappd Taplist (Demo placeholder)",
    ],
    copyright: "© 2026 Foundry Brewing Co. — Fictional Demo Concept by EXYLET.",
  },
} as const;
