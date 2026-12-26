import type { Metadata } from "next";
import { metadataSiteConfig } from "../site.config";

const title = `Privacy Policy | ${metadataSiteConfig.name}`;
const description = `Learn how Medico Chemist & Druggist (${metadataSiteConfig.name}) protects your privacy, WhatsApp inquiries, and prescription information in Uttar Pradesh.`;

export const privacyMetadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: {
    canonical: `${metadataSiteConfig.url}/privacy`,
    languages: {
      en: `${metadataSiteConfig.url}/privacy`,
      "en-IN": `${metadataSiteConfig.url}/privacy`,
      "x-default": `${metadataSiteConfig.url}/privacy`,
    },
  },
  openGraph: {
    title,
    description,
    url: `${metadataSiteConfig.url}/privacy`,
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
