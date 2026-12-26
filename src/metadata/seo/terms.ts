import type { Metadata } from "next";
import { metadataSiteConfig } from "../site.config";

const title = `Terms & Conditions | ${metadataSiteConfig.name}`;
const description = `Terms & conditions for Medico Chemist & Druggist (${metadataSiteConfig.name}), including UP FSDA drug license disclosures, Schedule H/H1 prescription policy, and restricted drugs notice.`;

export const termsMetadata: Metadata = {
  title: "Terms & Conditions",
  description,
  alternates: {
    canonical: `${metadataSiteConfig.url}/terms`,
    languages: {
      en: `${metadataSiteConfig.url}/terms`,
      "en-IN": `${metadataSiteConfig.url}/terms`,
      "x-default": `${metadataSiteConfig.url}/terms`,
    },
  },
  openGraph: {
    title,
    description,
    url: `${metadataSiteConfig.url}/terms`,
    siteName: metadataSiteConfig.name,
    images: [
      {
        url: metadataSiteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${metadataSiteConfig.name} Pharmacy Logo`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: metadataSiteConfig.social.twitter,
    title,
    description,
    images: [
      {
        url: metadataSiteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${metadataSiteConfig.name} Pharmacy Logo`,
      },
    ],
  },
};
