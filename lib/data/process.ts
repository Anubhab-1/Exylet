export interface ProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface ProcessData {
  readonly eyebrow: string;
  readonly heading: string;
  readonly steps: readonly ProcessStep[];
}

export const processData: ProcessData = {
  eyebrow: "HOW WE WORK",
  heading: "From first idea to live website.",
  steps: [
    {
      number: "01",
      title: "DISCOVER",
      description: "Understand the business, audience and project goals.",
    },
    {
      number: "02",
      title: "DESIGN",
      description: "Plan the structure, layout and visual experience.",
    },
    {
      number: "03",
      title: "DEVELOP",
      description: "Build the website using appropriate modern technologies.",
    },
    {
      number: "04",
      title: "DELIVER",
      description: "Test, refine and prepare the website for launch.",
    },
  ],
} as const;
