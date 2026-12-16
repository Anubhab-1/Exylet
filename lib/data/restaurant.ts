export type RestaurantMenuCategory =
  | "antipasti"
  | "pasta"
  | "mains"
  | "desserts";

export interface RestaurantDish {
  readonly name: string;
  readonly price: string;
  readonly description: string;
  readonly category: RestaurantMenuCategory;
}

export interface RestaurantGalleryItem {
  readonly id: string;
  readonly caption: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly spanClass: string;
}

export const restaurantData = {
  brand: "OSTERIA CAMPO",
  tagline: "A little Italy, around the corner.",
  navLinks: [
    { label: "Home", href: "#osteria-home" },
    { label: "Our Story", href: "#osteria-story" },
    { label: "Menu", href: "#osteria-menu" },
    { label: "Gallery", href: "#osteria-gallery" },
    { label: "Reservations", href: "#osteria-reservations" },
  ],
  navCta: {
    label: "Reserve a Table",
    href: "#osteria-reservations",
  },
  hero: {
    eyebrow: "ITALIAN NEIGHBOURHOOD TABLE",
    headline: "Good food. Long evenings. Better company.",
    supportingCopy:
      "An Italian table built around seasonal ingredients, familiar flavours and the pleasure of sharing a meal.",
    primaryCta: { label: "Explore the Menu", href: "#osteria-menu" },
    secondaryCta: { label: "Reserve a Table", href: "#osteria-reservations" },
    imageSrc: "/demos/restaurant/interior.jpg",
    imageAlt:
      "Warm candlelit dining room at Osteria Campo with wooden tables and olive plaster walls",
  },
  story: {
    eyebrow: "OUR PHILOSOPHY",
    headline: "Come as you are. Stay a little longer.",
    paragraphs: [
      "Osteria Campo is imagined as the kind of neighbourhood table where dinner never feels hurried. Our fictional kitchen draws from regional Italian home cooking—where ripe tomatoes, good olive oil, and handmade pasta do most of the talking.",
      "Every evening service is built around shared plates, unhurried conversation, and a dining room that feels warm from the moment you step through the door.",
    ],
    imageSrc: "/demos/restaurant/table-setting.jpg",
    imageAlt:
      "Intimate candlelit table setting at Osteria Campo with handmade ceramic plates and sourdough bread",
  },
  menu: {
    eyebrow: "LA CARTA",
    headline: "Seasonal plates, made to share.",
    subtitle:
      "Illustrative demonstration menu with sample INR pricing. Prepared in our fictional kitchen.",
    ctaLabel: "View Full Menu",
    categories: [
      { id: "antipasti", label: "Antipasti" },
      { id: "pasta", label: "Pasta" },
      { id: "mains", label: "Main Course" },
      { id: "desserts", label: "Desserts" },
    ] as const,
    dishes: [
      // Antipasti
      {
        name: "Burrata e Pomodori",
        price: "₹540",
        description:
          "Creamy burrata, heirloom tomatoes, torn basil, and cold-pressed olive oil.",
        category: "antipasti",
      },
      {
        name: "Bruschetta Classica",
        price: "₹390",
        description:
          "Charred country sourdough rubbed with garlic, vine tomatoes, and sea salt.",
        category: "antipasti",
      },
      {
        name: "Funghi Arrosto",
        price: "₹460",
        description:
          "Wood-roasted wild mushrooms with thyme, roasted garlic, and lemon zest.",
        category: "antipasti",
      },
      // Pasta
      {
        name: "Tagliatelle al Ragù",
        price: "₹680",
        description:
          "Fresh egg pasta ribbons tossed in a slow-simmered tomato and herb ragù.",
        category: "pasta",
      },
      {
        name: "Ravioli Ricotta",
        price: "₹640",
        description:
          "Hand-folded parcels filled with whipped ricotta, spinach, and brown butter.",
        category: "pasta",
      },
      {
        name: "Spaghetti Aglio e Olio",
        price: "₹560",
        description:
          "Bronze-die spaghetti with toasted garlic, Calabrian chilli, and parsley.",
        category: "pasta",
      },
      // Main Course
      {
        name: "Pollo alla Griglia",
        price: "₹780",
        description:
          "Herb-marinated grilled chicken with blistered cherry tomatoes and rosemary jus.",
        category: "mains",
      },
      {
        name: "Risotto ai Funghi",
        price: "₹740",
        description:
          "Carnaroli rice slow-cooked with porcini mushrooms, thyme, and aged Parmigiano.",
        category: "mains",
      },
      {
        name: "Lasagna della Casa",
        price: "₹760",
        description:
          "Baked layers of fresh pasta, slow ragù, béchamel, and golden mozzarella.",
        category: "mains",
      },
      // Desserts
      {
        name: "Tiramisu",
        price: "₹420",
        description:
          "Espresso-soaked savoiardi layered with mascarpone cream and dark cocoa.",
        category: "desserts",
      },
      {
        name: "Panna Cotta",
        price: "₹380",
        description:
          "Silky vanilla bean cream set gently with seasonal berry compote.",
        category: "desserts",
      },
      {
        name: "Chocolate Fondant",
        price: "₹450",
        description:
          "Warm dark chocolate cake with a molten centre and espresso cream.",
        category: "desserts",
      },
    ] satisfies readonly RestaurantDish[],
  },
  chefsSelection: {
    eyebrow: "CHEF'S SELECTION",
    title: "Risotto ai Funghi",
    price: "₹740",
    description:
      "Slow-stirred Carnaroli rice finished with wild porcini, roasted cremini, fresh thyme, and aged Parmigiano Reggiano. A comforting centrepiece for unhurried evenings.",
    note: "Sample featured dish — illustrative demo pricing.",
    imageSrc: "/demos/restaurant/chefs-selection.jpg",
    imageAlt:
      "Creamy wild mushroom risotto in a stoneware bowl on dark olive linen",
  },
  experience: {
    eyebrow: "THE TABLE",
    headline: "Warmth in every detail.",
    pillars: [
      {
        number: "01",
        title: "Intimate dining",
        description:
          "Soft candlelight, warm timber tables, and acoustics shaped for real conversation.",
      },
      {
        number: "02",
        title: "Fresh ingredients",
        description:
          "Seasonal produce, cold-pressed olive oil, and pasta rolled fresh before service.",
      },
      {
        number: "03",
        title: "Thoughtful presentation",
        description:
          "Handmade stoneware and simple, honest plating that lets the food shine.",
      },
      {
        number: "04",
        title: "Warm hospitality",
        description:
          "Attentive, unhurried service that treats every table like a familiar neighbour.",
      },
    ],
    featuredImage: {
      src: "/demos/restaurant/chef-prep.jpg",
      alt: "Chef dusting flour over handmade pasta ribbons in warm kitchen light",
    },
  },
  gallery: {
    eyebrow: "GALLERY",
    headline: "From the kitchen and dining room.",
    items: [
      {
        id: "interior",
        caption: "Candlelit evening dining room",
        imageSrc: "/demos/restaurant/interior.jpg",
        imageAlt: "Osteria Campo dining room at dusk",
        spanClass: "md:col-span-7 aspect-[16/10]",
      },
      {
        id: "pasta",
        caption: "Tagliatelle al Ragù",
        imageSrc: "/demos/restaurant/pasta.jpg",
        imageAlt: "Handmade tagliatelle al ragu in ceramic bowl",
        spanClass: "md:col-span-5 aspect-[4/3]",
      },
      {
        id: "baked",
        caption: "Wood-fired baked dishes & focaccia",
        imageSrc: "/demos/restaurant/baked.jpg",
        imageAlt: "Baked lasagna and focaccia in terracotta dish",
        spanClass: "md:col-span-4 aspect-[4/3]",
      },
      {
        id: "dessert",
        caption: "Classic Tiramisu",
        imageSrc: "/demos/restaurant/dessert.jpg",
        imageAlt: "Classic tiramisu dusted with cocoa",
        spanClass: "md:col-span-4 aspect-[4/3]",
      },
      {
        id: "table",
        caption: "Evening table settings",
        imageSrc: "/demos/restaurant/table-setting.jpg",
        imageAlt: "Evening table setting with ceramic plates and sourdough",
        spanClass: "md:col-span-4 aspect-[4/3]",
      },
      {
        id: "prep",
        caption: "Fresh pasta preparation",
        imageSrc: "/demos/restaurant/chef-prep.jpg",
        imageAlt: "Chef preparing fresh pasta by hand",
        spanClass: "md:col-span-12 aspect-[16/7]",
      },
    ] satisfies readonly RestaurantGalleryItem[],
  },
  reservations: {
    eyebrow: "RESERVATIONS",
    headline: "Book your evening table.",
    subtitle:
      "Demonstration reservation form with client-side validation. No live booking backend is connected.",
    timeSlots: [
      "18:00",
      "18:30",
      "19:00",
      "19:30",
      "20:00",
      "20:30",
      "21:00",
      "21:30",
    ],
    guestCounts: ["1 Guest", "2 Guests", "3 Guests", "4 Guests", "5 Guests", "6+ Guests"],
    demoConfirmationTitle: "Reservation Request Validated (Demo Mode)",
    demoConfirmationBody:
      "This is a demonstration form — no real table booking was sent. Your inputs passed client-side validation.",
  },
  location: {
    eyebrow: "LOCATION & HOURS",
    headline: "Find us in the neighbourhood.",
    description:
      "Osteria Campo is a fictional demonstration restaurant located in a sample Kolkata neighbourhood. Details below are illustrative demo content.",
    addressLabel: "Sample Demo Location",
    addressValue: "Fictional Neighbourhood, Ballygunge-inspired Quarter, Kolkata",
    hoursLabel: "Sample Opening Hours (Demo Info)",
    hours: [
      { days: "Tuesday – Friday", time: "5:30 PM – 10:30 PM" },
      { days: "Saturday – Sunday", time: "12:30 PM – 3:30 PM · 6:00 PM – 11:00 PM" },
      { days: "Monday", time: "Closed" },
    ],
    mapNote: "Illustrative map placeholder — fictional demo location.",
  },
  footer: {
    description:
      "A fictional Italian neighbourhood restaurant crafted by EXYLET to demonstrate editorial hospitality web design.",
    contactPlaceholders: [
      "Email: reservations@osteria-demo.example (placeholder)",
      "Phone: Sample contact pending",
    ],
    socialPlaceholders: ["Instagram (Demo placeholder)", "Facebook (Demo placeholder)"],
    copyright: "© 2026 Osteria Campo — Fictional Demo Concept by EXYLET.",
  },
} as const;
