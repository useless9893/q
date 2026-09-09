import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { getAllPapers } from "@/data/papers";

/**
 * Generates an automated XML sitemap conforming to Google Search Console
 * and Schema.org technical guidelines.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();
  const papers = getAllPapers();

  const paperEntries: MetadataRoute.Sitemap = papers.map((paper) => ({
    url: `${SITE_CONFIG.url}/question-papers/${paper.slug.join("/")}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_CONFIG.url,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...paperEntries,
  ];
}
