import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { SITE_URL } from "@/lib/brand";

async function baseUrl() {
  const h = await headers();
  const host = h.get("host") ?? "";
  if (!/^[a-z0-9.-]+(:\d+)?$/i.test(host)) return process.env.SITE_URL || SITE_URL;
  return `${h.get("x-forwarded-proto") ?? "https"}://${host}`;
}

export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = await baseUrl();
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    host: base,
    sitemap: `${base}/sitemap.xml`,
  };
}
