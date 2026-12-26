import { siteConfig } from "@/config/site";
import { metadataSiteConfig } from "../site.config";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  name: siteConfig.shop.firmName,
  alternateName: metadataSiteConfig.shortName,
  url: metadataSiteConfig.url,
  logo: `${metadataSiteConfig.url}${metadataSiteConfig.ogImage}`,
  image: `${metadataSiteConfig.url}${metadataSiteConfig.ogImage}`,
  description: metadataSiteConfig.description,
  telephone: "+91-98765-43210",
  email: metadataSiteConfig.social.email,
  priceRange: "₹",
  openingHours: "Mo-Su 08:00-22:30",
  areaServed: [
    { "@type": "City", name: "Lucknow" },
    { "@type": "State", name: "Uttar Pradesh" },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 14, Ground Floor, Hazratganj Market",
    addressLocality: "Lucknow",
    addressRegion: "UP",
    postalCode: "226001",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-98765-43210",
    email: metadataSiteConfig.social.email,
    contactType: "customer service",
    availableLanguage: ["English", "Hindi"],
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: metadataSiteConfig.name,
  url: metadataSiteConfig.url,
  description: metadataSiteConfig.description,
  inLanguage: "en-IN",
  publisher: {
    "@type": "Pharmacy",
    name: siteConfig.shop.firmName,
    logo: {
      "@type": "ImageObject",
      url: `${metadataSiteConfig.url}${metadataSiteConfig.ogImage}`,
    },
  },
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: siteConfig.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};
