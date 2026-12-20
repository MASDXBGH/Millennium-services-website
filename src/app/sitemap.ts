import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site-config";
import { SERVICE_PILLARS } from "@/data/programs";

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceUrls = SERVICE_PILLARS.map((p) => ({
    url: `${SITE_CONFIG.url}/services/${p.slug}`,
    lastModified: new Date(),
  }));

  return [
    { url: SITE_CONFIG.url, lastModified: new Date() },
    { url: `${SITE_CONFIG.url}/contact`, lastModified: new Date() },
    ...serviceUrls,
  ];
}
