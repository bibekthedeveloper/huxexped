import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const legalPaths = ["/privacy-policy", "/terms-and-conditions", "/refund-and-cancellation"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...legalPaths.map((path) => ({
      url: `${site.url}${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}