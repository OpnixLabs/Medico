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
