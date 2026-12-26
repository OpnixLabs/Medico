import type { Metadata } from "next";
import { metadataSiteConfig } from "../site.config";

const title = `Contact Us | ${metadataSiteConfig.name}`;
const description = `Contact Medico Chemist & Druggist (${metadataSiteConfig.name}) in Hazratganj, Lucknow, UP. View shop timings, address, phone number, WhatsApp inquiry, and Form 20/21 license details.`;

export const contactMetadata: Metadata = {
  title: "Contact Us",
  description,
  alternates: {
    canonical: `${metadataSiteConfig.url}/contact`,
    languages: {
      en: `${metadataSiteConfig.url}/contact`,
      "en-IN": `${metadataSiteConfig.url}/contact`,
      "x-default": `${metadataSiteConfig.url}/contact`,
    },
  },
  openGraph: {
    title,
    description,
    url: `${metadataSiteConfig.url}/contact`,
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
