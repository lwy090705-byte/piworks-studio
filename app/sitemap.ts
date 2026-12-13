import type { MetadataRoute } from "next";

const BASE = process.env.SITE_URL || "https://piworks-studio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
  ];
}
