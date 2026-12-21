import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://shrinidhim13.github.io/",
      lastModified: new Date("2026-12-21"),
    },
  ];
}
