import type { Metadata } from "next";
import { metadataSiteConfig } from "../site.config";

export const homeMetadata: Metadata = {
  title: `${metadataSiteConfig.name}`,
  description: metadataSiteConfig.description,
  alternates: {
    canonical: `${metadataSiteConfig.url}/`,
    languages: {
      en: `${metadataSiteConfig.url}/`,
      "en-IN": `${metadataSiteConfig.url}/`,
      "x-default": `${metadataSiteConfig.url}/`,
    },
  },
  openGraph: {
    title: `${metadataSiteConfig.name}`,
    description: metadataSiteConfig.ogDescription,
    url: `${metadataSiteConfig.url}/`,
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
    title: `${metadataSiteConfig.name}`,
    description: metadataSiteConfig.ogDescription,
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
