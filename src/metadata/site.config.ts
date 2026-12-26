const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
if (!siteUrl) {
  throw new Error(
    "Missing required environment variable: NEXT_PUBLIC_SITE_URL",
  );
}

export const metadataSiteConfig = {
  name: "Medico",
  shortName: "Medico",
  description:
    "UP FSDA-compliant retail pharmacy website displaying Form 20 & Form 21 drug licenses, registered pharmacist details, and weekly-updated medicine stock list in Uttar Pradesh.",
  ogDescription:
    "Trusted medicines from your licensed UP pharmacy. View Form 20/21 licenses, UPPC pharmacist credentials, and weekly stock list.",
  url: siteUrl,
  ogImage: "/og-image.webp",
  keywords: [
    "UP medical shop",
    "UP FSDA pharmacy",
    "Lucknow chemist",
    "Drug license Form 20 21",
    "Registered pharmacist UPPC",
    "Medical store website Uttar Pradesh",
  ],
  authors: [{ name: "Medico Chemist & Druggist", url: siteUrl }],
  creator: "medico",
  publisher: "Medico Chemist & Druggist",
  social: {
    twitter: "@medico",
    email: "hello@medico-up.example",
    github: "https://github.com/medico",
  },
} as const;

export type MetadataSiteConfig = typeof metadataSiteConfig;
