export interface CommitmentData {
  readonly eyebrow: string;
  readonly heading: string;
  readonly items: readonly string[];
}

export const commitmentData: CommitmentData = {
  eyebrow: "OUR COMMITMENT",
  heading: "A better experience, from first conversation to final launch.",
  items: [
    "Transparent communication.",
    "Thoughtful design.",
    "Quality development.",
    "Reliable support.",
  ],
} as const;
