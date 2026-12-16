export interface StudioStatement {
  readonly label: string;
  readonly body: string;
}

export interface StudioValue {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface AboutData {
  readonly eyebrow: string;
  readonly heading: string;
  readonly headingHighlight: string;
  readonly introduction: string;
  readonly statements: readonly StudioStatement[];
  readonly valuesLabel: string;
  readonly values: readonly StudioValue[];
}

export const aboutData: AboutData = {
  eyebrow: "GET TO KNOW US",
  heading: "Good ideas deserve",
  headingHighlight: "great websites.",
  introduction:
    "Exylet helps businesses establish a stronger online presence through thoughtful website design and development. We combine creativity, modern technology and practical thinking to create websites that make a meaningful first impression.",
  statements: [
    {
      label: "OUR MISSION",
      body: "To make professional, thoughtful web experiences accessible to businesses of different sizes.",
    },
    {
      label: "OUR VISION",
      body: "To help businesses build a stronger digital presence through websites that are useful, engaging and built with purpose.",
    },
  ],
  valuesLabel: "OUR VALUES",
  values: [
    {
      number: "01",
      title: "Creativity",
      description:
        "Every business has a different story. Its website should reflect that.",
    },
    {
      number: "02",
      title: "Transparency",
      description:
        "Clear communication, honest expectations and straightforward collaboration.",
    },
    {
      number: "03",
      title: "Quality",
      description:
        "Thoughtful design, reliable development and attention to detail.",
    },
  ],
} as const;
