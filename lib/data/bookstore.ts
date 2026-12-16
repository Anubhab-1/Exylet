export type BookGenre =
  | "Fiction"
  | "Non-fiction"
  | "Poetry"
  | "Art & Design"
  | "Children's Books";

export type BookCoverPalette =
  | "forest"
  | "sage"
  | "terracotta"
  | "paper"
  | "ink";

export type BookCoverMotif =
  | "arch"
  | "circle"
  | "grid"
  | "lines"
  | "frame";

export interface BookItem {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly genre: BookGenre;
  readonly priceInr: number;
  readonly imprint: string;
  readonly description: string;
  readonly palette: BookCoverPalette;
  readonly motif: BookCoverMotif;
}

export interface JournalArticle {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly excerpt: string;
  readonly readTime: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly paragraphs: readonly string[];
}

export const bookstoreData = {
  brand: "ALDER & PAGE",
  subtitle: "Independent Bookshop & Literary Space",
  navLinks: [
    { label: "Home", href: "#bookshop-home" },
    { label: "Our Story", href: "#bookshop-story" },
    { label: "Browse Books", href: "#bookshop-collection" },
    { label: "Journal", href: "#bookshop-journal" },
    { label: "Visit Us", href: "#bookshop-visit" },
  ],
  hero: {
    eyebrow: "CURATED PRINT & INDEPENDENT VOICES",
    headline: "Stories worth slowing down for.",
    supportingCopy:
      "A thoughtful collection of books, independent voices and little discoveries waiting between the pages.",
    primaryCta: { label: "Explore the Collection", href: "#bookshop-collection" },
    secondaryCta: { label: "Our Bookshop", href: "#bookshop-story" },
    mainImageSrc: "/demos/bookstore/shelves.jpg",
    mainImageAlt: "Warm oak bookshelves and curated titles at Alder & Page",
    accentImageSrc: "/demos/bookstore/open-book.jpg",
    accentImageAlt: "Open book beside a warm cup of coffee on a wooden table",
  },
  philosophy: {
    eyebrow: "OUR PHILOSOPHY",
    headline: "A bookshop for the curious.",
    intro:
      "Alder & Page is imagined as a quiet sanctuary for readers who still love the weight of paper, unhurried browsing, and conversations sparked by a handwritten shelf note.",
    pillars: [
      {
        title: "Carefully selected books",
        detail:
          "Every shelf is curated by hand rather than by algorithm, balancing enduring classics with fresh discoveries.",
      },
      {
        title: "Independent authors",
        detail:
          "Dedicated space for small presses, regional translations, and emerging literary voices.",
      },
      {
        title: "Thoughtful recommendations",
        detail:
          "Handwritten reading notes tucked inside jackets to help you find your next favourite book.",
      },
      {
        title: "A welcoming literary community",
        detail:
          "Evening readings, quiet Sundays, and an open table for anyone who loves to read.",
      },
    ],
    imageSrc: "/demos/bookstore/reading-corner.jpg",
    imageAlt: "Tall wooden bookshelves in a quiet sunlit reading space",
  },
  genres: [
    "Fiction",
    "Non-fiction",
    "Poetry",
    "Art & Design",
    "Children's Books",
  ] as readonly BookGenre[],
  books: [
    {
      id: "quiet-atlas",
      title: "The Quiet Atlas of Small Hours",
      author: "Meera Sen",
      genre: "Fiction",
      priceInr: 499,
      imprint: "ALDER PRESS",
      description:
        "A lyrical novel following a night-shift cartographer mapping forgotten courtyards.",
      palette: "forest",
      motif: "arch",
    },
    {
      id: "monsoon-letters",
      title: "Letters Before the Monsoon",
      author: "Aarav Kulkarni",
      genre: "Fiction",
      priceInr: 450,
      imprint: "VERANDA EDITIONS",
      description:
        "Interlinked stories of three generations reuniting in a coastal ancestral home.",
      palette: "terracotta",
      motif: "circle",
    },
    {
      id: "notebook-craft",
      title: "Notes on Slow Making",
      author: "Rohan Chatterjee",
      genre: "Non-fiction",
      priceInr: 580,
      imprint: "COMMONPLACE",
      description:
        "Essays on independent craft, patient attention, and the rituals of everyday work.",
      palette: "sage",
      motif: "lines",
    },
    {
      id: "city-botanica",
      title: "Botanica of Side Streets",
      author: "Nandini Bose",
      genre: "Non-fiction",
      priceInr: 620,
      imprint: "LEAF & INK",
      description:
        "An illustrated natural history of trees, gardens, and wild flora in old cities.",
      palette: "paper",
      motif: "frame",
    },
    {
      id: "salt-and-chalk",
      title: "Salt, Chalk & Afternoon Rain",
      author: "Kavita Nair",
      genre: "Poetry",
      priceInr: 360,
      imprint: "STANZA HOUSE",
      description:
        "Forty-two concise poems observing trains, balconies, and quiet domestic light.",
      palette: "ink",
      motif: "lines",
    },
    {
      id: "paper-lanterns",
      title: "Borrowed Windows",
      author: "Devika Menon",
      genre: "Poetry",
      priceInr: 390,
      imprint: "STANZA HOUSE",
      description:
        "Verse written across seasons of travel, memory, and correspondence.",
      palette: "sage",
      motif: "arch",
    },
    {
      id: "grid-and-margin",
      title: "Margins & Proportion",
      author: "Siddharth Rao",
      genre: "Art & Design",
      priceInr: 890,
      imprint: "FOLIO STUDIO",
      description:
        "A visual study of editorial book typography, paper grain, and spatial rhythm.",
      palette: "paper",
      motif: "grid",
    },
    {
      id: "clay-and-linen",
      title: "Form in Everyday Objects",
      author: "Tara Deshmukh",
      genre: "Art & Design",
      priceInr: 840,
      imprint: "FOLIO STUDIO",
      description:
        "Conversations with independent ceramicists, bookbinders, and textile weavers.",
      palette: "terracotta",
      motif: "frame",
    },
    {
      id: "sparrow-library",
      title: "The Sparrow's Pocket Library",
      author: "Ananya Roy",
      genre: "Children's Books",
      priceInr: 340,
      imprint: "ACORN TALES",
      description:
        "A gentle illustrated tale about a small bird who collects lost bookmarks.",
      palette: "forest",
      motif: "circle",
    },
    {
      id: "cloud-bakers",
      title: "Where Do Clouds Sleep?",
      author: "Vikramaditya Das",
      genre: "Children's Books",
      priceInr: 320,
      imprint: "ACORN TALES",
      description:
        "A bedtime picture book celebrating curiosity, night skies, and imagination.",
      palette: "sage",
      motif: "circle",
    },
  ] satisfies readonly BookItem[],
  bookOfTheMonthId: "quiet-atlas",
  readingRoom: {
    eyebrow: "THE READING ROOM",
    headline: "More than shelves. A place to linger.",
    experiences: [
      {
        number: "01",
        title: "Quiet reading corners",
        description:
          "Warm timber armchairs tucked beside tall windows for unhurried afternoon reading.",
      },
      {
        number: "02",
        title: "Literary discussions",
        description:
          "Monthly small-group reading circles exploring translated fiction and essays.",
      },
      {
        number: "03",
        title: "Author gatherings",
        description:
          "Intimate evening readings and conversations with independent writers and poets.",
      },
      {
        number: "04",
        title: "Community recommendations",
        description:
          "A shared reader board where visitors leave handwritten notes on books they loved.",
      },
    ],
    primaryImage: {
      src: "/demos/bookstore/literary-event.jpg",
      alt: "Curated stacks of books arranged for an independent bookshop gathering",
    },
    secondaryImage: {
      src: "/demos/bookstore/open-book.jpg",
      alt: "Open book and coffee in a quiet reading corner",
    },
  },
  journal: {
    eyebrow: "THE LITERARY JOURNAL",
    headline: "Notes from the reading table.",
    articles: [
      {
        id: "art-of-reading-slowly",
        category: "Essay",
        title: "The Art of Reading Slowly",
        excerpt:
          "Why stepping away from reading counts and returning to unhurried pages restores the joy of books.",
        readTime: "4 min read · Sample Article",
        imageSrc: "/demos/bookstore/open-book.jpg",
        imageAlt: "Open book on a wooden table beside coffee",
        paragraphs: [
          "There is a quiet pleasure in reading a book without checking how many chapters remain. When we treat reading as a race to finish, we miss the cadence of sentences and the small pauses where an author lets an idea settle.",
          "At Alder & Page, our reading room was imagined around this slower rhythm: a pencil in the margin, a bookmark left mid-paragraph, and a willingness to sit with a single chapter for an entire afternoon.",
        ],
      },
      {
        id: "finding-next-favourite-author",
        category: "Curation",
        title: "Finding Your Next Favourite Author",
        excerpt:
          "How small presses, translated editions, and handwritten shelf cards lead to unexpected discoveries.",
        readTime: "3 min read · Sample Article",
        imageSrc: "/demos/bookstore/book-stack.jpg",
        imageAlt: "Stack of curated literary editions",
        paragraphs: [
          "Algorithms are skilled at recommending books that resemble what you have already read. Independent bookshops excel at the opposite: introducing you to a voice you didn't know you were looking for.",
          "Follow the colophon of a small press you admire, pick up a slim book of translated essays, or ask a bookseller what kept them awake past midnight last week.",
        ],
      },
      {
        id: "why-independent-bookshops-matter",
        category: "Community",
        title: "Why Independent Bookshops Still Matter",
        excerpt:
          "Beyond retail, neighbourhood bookshops remain vital gathering rooms for curiosity and conversation.",
        readTime: "5 min read · Sample Article",
        imageSrc: "/demos/bookstore/shelves.jpg",
        imageAlt: "Oak bookshelves inside an independent bookshop",
        paragraphs: [
          "A neighbourhood bookshop is one of the few public rooms where you are welcome to browse without urgency, eavesdrop on a debate about a novel, and leave with something you hadn't planned to buy.",
          "By championing independent publishers and hosting local readers, bookshops keep literary culture tactile, human, and rooted in place.",
        ],
      },
    ] satisfies readonly JournalArticle[],
  },
  gallery: {
    eyebrow: "INSIDE THE SHOP",
    headline: "Paper, timber, and quiet light.",
    items: [
      {
        id: "shelves",
        caption: "Curated oak shelving",
        imageSrc: "/demos/bookstore/shelves.jpg",
        imageAlt: "Oak bookshelves filled with curated titles",
        spanClass: "md:col-span-7 aspect-[16/10]",
      },
      {
        id: "corner",
        caption: "The reading room",
        imageSrc: "/demos/bookstore/reading-corner.jpg",
        imageAlt: "Sunlit reading corner with bookshelves",
        spanClass: "md:col-span-5 aspect-[4/3]",
      },
      {
        id: "stack",
        caption: "New independent arrivals",
        imageSrc: "/demos/bookstore/book-stack.jpg",
        imageAlt: "Stack of independent books on table",
        spanClass: "md:col-span-4 aspect-[4/3]",
      },
      {
        id: "event",
        caption: "Weekend book tables",
        imageSrc: "/demos/bookstore/literary-event.jpg",
        imageAlt: "Book tables prepared for weekend readers",
        spanClass: "md:col-span-4 aspect-[4/3]",
      },
      {
        id: "pages",
        caption: "Unhurried afternoons",
        imageSrc: "/demos/bookstore/open-book.jpg",
        imageAlt: "Open book pages in natural light",
        spanClass: "md:col-span-4 aspect-[4/3]",
      },
    ],
  },
  visit: {
    eyebrow: "VISIT OUR BOOKSHOP",
    headline: "Step inside and browse awhile.",
    description:
      "Alder & Page is a fictional demonstration bookshop set in a sample Kolkata neighbourhood. All address, contact, and schedule details below are illustrative demo content.",
    locationLabel: "Fictional Sample Location",
    locationValue: "Sample Literary Lane, South Kolkata (Demo Address)",
    hoursLabel: "Sample Opening Hours (Demo Info)",
    hours: [
      { days: "Tuesday – Friday", time: "10:30 AM – 8:00 PM" },
      { days: "Saturday – Sunday", time: "10:00 AM – 8:30 PM" },
      { days: "Monday", time: "Closed for restocking" },
    ],
    contactPlaceholder: "hello@alderandpage-demo.example (Placeholder)",
    ctaLabel: "Plan Your Visit",
    mapNote: "Illustrative map placeholder — fictional demo location.",
  },
  newsletter: {
    eyebrow: "THE SUNDAY LETTER",
    headline: "Notes on new arrivals & quiet evenings.",
    description:
      "A fictional demonstration newsletter signup. Enter an email address to preview client-side validation.",
    successTitle: "Subscribed (Demo Mode)",
    successMessage:
      "Your email passed validation. This is a visual demo — no real mailing list or backend service is connected.",
  },
  footer: {
    statement:
      "A fictional independent bookshop and literary space crafted by EXYLET to showcase editorial web design.",
    socialPlaceholders: [
      "Instagram (Demo placeholder)",
      "Goodreads Circle (Demo placeholder)",
    ],
    copyright: "© 2026 Alder & Page — Fictional Demo Concept by EXYLET.",
  },
} as const;
