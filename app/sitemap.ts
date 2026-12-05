import type { MetadataRoute } from "next";

const siteUrl = "https://abdullahahmer.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/projects`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${siteUrl}/achievements`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${siteUrl}/cv`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
