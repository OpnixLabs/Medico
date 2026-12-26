import type { Metadata } from "next";
import { metadataSiteConfig } from "../site.config";

export const rootMetadata: Metadata = {
  metadataBase: new URL(metadataSiteConfig.url),
  applicationName: metadataSiteConfig.name,
  category: "Health & Pharmacy",
  title: {
    default: `${metadataSiteConfig.name}`,
    template: ``,
  },
  description: metadataSiteConfig.description,
  keywords: [...metadataSiteConfig.keywords],
  authors: [...metadataSiteConfig.authors],
  creator: metadataSiteConfig.creator,
  publisher: metadataSiteConfig.publisher,
  openGraph: {
    title: `${metadataSiteConfig.name} — Licensed Retail Pharmacy in Uttar Pradesh`,
    description: metadataSiteConfig.ogDescription,
    url: `${metadataSiteConfig.url}/`,
    siteName: metadataSiteConfig.name,
    images: [
      {
        url: metadataSiteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${metadataSiteConfig.name} — Licensed Retail Pharmacy`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: metadataSiteConfig.social.twitter,
    title: `${metadataSiteConfig.name} — Licensed Retail Pharmacy in Uttar Pradesh`,
    description: metadataSiteConfig.ogDescription,
    images: [
      {
        url: metadataSiteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${metadataSiteConfig.name} — Licensed Retail Pharmacy`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};
