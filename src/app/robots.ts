import type { MetadataRoute } from "next";
import { metadataSiteConfig } from "@/metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${metadataSiteConfig.url}/sitemap.xml`,
    host: metadataSiteConfig.url,
  };
}
