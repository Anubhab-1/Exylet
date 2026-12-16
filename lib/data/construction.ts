export type ProjectCategoryFilter =
  | "All"
  | "Residential"
  | "Commercial"
  | "Interior & Architecture";

export interface ConstructionProject {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly category: string;
  readonly filterGroup: Exclude<ProjectCategoryFilter, "All">;
  readonly location: string;
  readonly description: string;
  readonly scope: string;
  readonly area: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly spanClass: string;
}

export const constructionData = {
  brand: "FORM & FRAME",
  discipline: "Architecture | Construction | Interior Design",
  navLinks: [
    { label: "Home", href: "#ff-home" },
    { label: "About", href: "#ff-about" },
    { label: "Services", href: "#ff-services" },
    { label: "Projects", href: "#ff-projects" },
    { label: "Process", href: "#ff-process" },
    { label: "Contact", href: "#ff-contact" },
  ],
  navCta: { label: "Start a Project", href: "#ff-contact" },
  hero: {
    eyebrow: "ARCHITECTURE · CONSTRUCTION · INTERIORS",
    headline: "WE SHAPE SPACES. WE BUILD POSSIBILITIES.",
    supportingCopy:
      "Thoughtful architecture, considered construction and spaces designed around the way people live and work.",
    primaryCta: { label: "Explore Projects", href: "#ff-projects" },
    secondaryCta: { label: "Start a Project", href: "#ff-contact" },
    imageSrc: "/demos/construction/hero.jpg",
    imageAlt:
      "Modern concrete, timber, and steel architectural building designed by Form & Frame",
  },
  intro: {
    eyebrow: "OUR STUDIO",
    headline: "Built on thoughtful design. Defined by lasting quality.",
    paragraphs: [
      "Form & Frame is a fictional architecture and construction practice bringing spatial planning, structural precision, and interior detailing together under one roof.",
      "Every project begins with how light, proportion, and honest materials serve the people who inhabit the space—before a single foundation is poured.",
    ],
    imageSrc: "/demos/construction/courtyard.jpg",
    imageAlt: "Minimalist concrete and glass architectural structure",
  },
  services: {
    eyebrow: "CAPABILITIES",
    headline: "What we design and build.",
    items: [
      {
        number: "01",
        title: "Architectural Design",
        description:
          "Spatial concepts, site planning, and architectural documentation tailored to context and climate.",
        iconName: "compass",
      },
      {
        number: "02",
        title: "Residential Construction",
        description:
          "Custom homes built with structural discipline, clean detailing, and enduring material finishes.",
        iconName: "home",
      },
      {
        number: "03",
        title: "Commercial Spaces",
        description:
          "Studios, offices, and mixed-use environments structured for clarity, light, and daily workflow.",
        iconName: "building",
      },
      {
        number: "04",
        title: "Interior Design",
        description:
          "Cohesive interior architecture, custom joinery, and material palettes aligned with the structure.",
        iconName: "layers",
      },
      {
        number: "05",
        title: "Renovation & Restoration",
        description:
          "Thoughtful adaptive reuse and structural upgrades that respect existing architectural character.",
        iconName: "hammer",
      },
      {
        number: "06",
        title: "Project Management",
        description:
          "Transparent scheduling, site coordination, and quality oversight from schematic design to handover.",
        iconName: "clipboard",
      },
    ] as const,
  },
  projects: {
    eyebrow: "SELECTED CONCEPTS (FICTIONAL DEMO)",
    headline: "FEATURED PROJECTS.",
    subtitle:
      "Six fictional sample projects illustrating residential, commercial, and interior capabilities.",
    categories: [
      "All",
      "Residential",
      "Commercial",
      "Interior & Architecture",
    ] as readonly ProjectCategoryFilter[],
    items: [
      {
        id: "courtyard-residence",
        number: "01",
        title: "The Courtyard Residence",
        category: "Residential Architecture",
        filterGroup: "Residential",
        location: "Fictional Sample Location, South Kolkata",
        description:
          "A two-storey concrete and timber home organized around a shaded central garden courtyard.",
        scope: "Architecture & Full Build (Sample)",
        area: "3,800 sq ft (Sample)",
        imageSrc: "/demos/construction/courtyard.jpg",
        imageAlt: "The Courtyard Residence minimalist concrete facade",
        spanClass: "md:col-span-7",
      },
      {
        id: "urban-workspace",
        number: "02",
        title: "The Urban Workspace",
        category: "Commercial Design",
        filterGroup: "Commercial",
        location: "Fictional Business District, Kolkata",
        description:
          "A daylight-first studio office with acoustic glass partitions and warm timber worktables.",
        scope: "Commercial Interior & Fit-Out (Sample)",
        area: "5,200 sq ft (Sample)",
        imageSrc: "/demos/construction/workspace.jpg",
        imageAlt: "The Urban Workspace glass-walled modern office",
        spanClass: "md:col-span-5",
      },
      {
        id: "quiet-house",
        number: "03",
        title: "The Quiet House",
        category: "Contemporary Residential",
        filterGroup: "Residential",
        location: "Fictional Lakeside Enclave, Kolkata",
        description:
          "Clean horizontal rooflines, deep overhangs, and natural cross-ventilation for calm daily living.",
        scope: "Architecture & Construction (Sample)",
        area: "3,100 sq ft (Sample)",
        imageSrc: "/demos/construction/hero.jpg",
        imageAlt: "The Quiet House modern timber and concrete residence",
        spanClass: "md:col-span-6",
      },
      {
        id: "atrium-offices",
        number: "04",
        title: "The Atrium Offices",
        category: "Commercial Construction",
        filterGroup: "Commercial",
        location: "Fictional Tech Quarter, Kolkata",
        description:
          "Multi-level commercial workspace anchored by a central glass atrium and exposed steel framing.",
        scope: "Structural & Commercial Build (Sample)",
        area: "12,000 sq ft (Sample)",
        imageSrc: "/demos/construction/atrium.jpg",
        imageAlt: "The Atrium Offices reflective glass interior",
        spanClass: "md:col-span-6",
      },
      {
        id: "stone-timber-retreat",
        number: "05",
        title: "The Stone & Timber Retreat",
        category: "Interior Design",
        filterGroup: "Interior & Architecture",
        location: "Fictional Hillside Sample Site",
        description:
          "Tactile stone surfaces, bespoke oak millwork, and restrained lighting for a weekend residence.",
        scope: "Interior Architecture & Joinery (Sample)",
        area: "2,400 sq ft (Sample)",
        imageSrc: "/demos/construction/pavilion.jpg",
        imageAlt: "The Stone and Timber Retreat architectural concrete detail",
        spanClass: "md:col-span-5",
      },
      {
        id: "modern-pavilion",
        number: "06",
        title: "The Modern Pavilion",
        category: "Architectural Design",
        filterGroup: "Interior & Architecture",
        location: "Fictional Cultural Precinct, Kolkata",
        description:
          "An open-span exhibition and studio pavilion balancing raw concrete planes with natural light.",
        scope: "Concept & Architectural Design (Sample)",
        area: "4,500 sq ft (Sample)",
        imageSrc: "/demos/construction/pavilion.jpg",
        imageAlt: "The Modern Pavilion geometric concrete structure",
        spanClass: "md:col-span-7",
      },
    ] satisfies readonly ConstructionProject[],
  },
  approach: {
    eyebrow: "OUR APPROACH",
    headline: "Every detail has a purpose.",
    principles: [
      {
        number: "01",
        title: "Thoughtful Planning",
        description:
          "Every site, orientation, and brief is studied carefully before drawing the first structural grid.",
      },
      {
        number: "02",
        title: "Functional Design",
        description:
          "Spaces are organized around natural movement, daylight, and how people actually use them.",
      },
      {
        number: "03",
        title: "Quality Materials",
        description:
          "We favour honest, durable materials that age gracefully with minimal maintenance.",
      },
      {
        number: "04",
        title: "Responsible Execution",
        description:
          "Disciplined site supervision and clear documentation keep build quality aligned with design intent.",
      },
    ],
  },
  process: {
    eyebrow: "DEVELOPMENT PROCESS",
    headline: "Structured from first sketch to handover.",
    steps: [
      {
        number: "01",
        title: "Consultation",
        description: "Review site context, project goals, and feasibility.",
      },
      {
        number: "02",
        title: "Concept & Planning",
        description: "Establish spatial layout, massing, and preliminary budgets.",
      },
      {
        number: "03",
        title: "Design & Development",
        description: "Refine architectural drawings, materials, and engineering.",
      },
      {
        number: "04",
        title: "Construction",
        description: "Coordinate trades, site execution, and quality milestones.",
      },
      {
        number: "05",
        title: "Handover",
        description: "Final walkthrough, documentation, and keys delivered.",
      },
    ],
  },
  materials: {
    eyebrow: "MATERIALS & CRAFTSMANSHIP",
    headline: "Honest surfaces, built to endure.",
    items: [
      {
        name: "Concrete",
        note: "Board-formed and architectural cast-in-place structure.",
        swatchClass: "bg-[#8A8A80]/30",
      },
      {
        name: "Natural Stone",
        note: "Honed basalt, travertine, and local quarry finishes.",
        swatchClass: "bg-[#E9E7DF]",
      },
      {
        name: "Timber",
        note: "Seasoned teak, oak joinery, and warm acoustic soffits.",
        swatchClass: "bg-[#A47C59]/35",
      },
      {
        name: "Glass",
        note: "Low-iron daylight glazing and slim structural frames.",
        swatchClass: "bg-[#FFFFFF]",
      },
      {
        name: "Metal",
        note: "Blackened steel, anodized aluminium, and brass hardware.",
        swatchClass: "bg-[#252824]/15",
      },
    ],
    imageSrc: "/demos/construction/pavilion.jpg",
    imageAlt: "Close-up of modern architectural concrete, glass, and steel surfaces",
  },
  whyFormFrame: {
    eyebrow: "WHY FORM & FRAME",
    headline: "Clarity at every stage of the build.",
    commitments: [
      {
        title: "Transparent communication",
        description:
          "Clear schedules, honest scope discussions, and regular site updates.",
      },
      {
        title: "Considered design decisions",
        description:
          "Every proportion, junction, and material choice serves a clear architectural purpose.",
      },
      {
        title: "Attention to detail",
        description:
          "Clean shadow gaps, aligned joinery, and disciplined finishing across every room.",
      },
      {
        title: "Reliable project coordination",
        description:
          "Integrated alignment between architecture, structural work, and interior execution.",
      },
    ],
  },
  contact: {
    eyebrow: "START A PROJECT",
    headline: "Let's discuss your space.",
    description:
      "Fictional demonstration inquiry form. Fill in the fields below to test client-side validation.",
    projectTypes: [
      "Residential Architecture",
      "Residential Construction",
      "Commercial Space",
      "Interior Design",
      "Renovation & Restoration",
    ],
    budgets: [
      "Exploratory / Early Stage",
      "Sample Tier A (Demo)",
      "Sample Tier B (Demo)",
      "Sample Tier C (Demo)",
    ],
    demoTitle: "Inquiry Validated (Demo Mode)",
    demoMessage:
      "Your project details passed client-side validation. No live backend or email service is connected.",
  },
  footer: {
    statement:
      "A fictional architecture, construction, and interior design practice created by EXYLET to showcase minimalist editorial web design.",
    contactPlaceholders: [
      "Email: studio@formandframe-demo.example (Placeholder)",
      "Location: Fictional Studio, Kolkata (Demo)",
    ],
    socialPlaceholders: [
      "Instagram (Demo placeholder)",
      "LinkedIn (Demo placeholder)",
    ],
    copyright: "© 2026 Form & Frame — Fictional Demo Concept by EXYLET.",
  },
} as const;
