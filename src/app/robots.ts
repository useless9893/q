import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "Mediapartners-Google",
          "Google-Extended",
          "Google-CloudVertexBot",
          "Bingbot",
        ],
        allow: ["/"],
        disallow: ["/api/indexnow"],
      },
      {
        // AI Search & Generative Engine Crawlers (ChatGPT, Claude, Perplexity)
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "anthropic-ai",
          "cohere-ai",
        ],
        allow: ["/", "/llms.txt", "/llms-full.txt", "/sitemap.xml", "/sitemap-images.xml"],
        disallow: ["/api/indexnow"],
      },
      {
        // Restrict aggressive generic scrapers without search visibility
        userAgent: ["CCBot"],
        disallow: ["/"],
      },
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/api/indexnow"],
      },
    ],
    sitemap: [
      `${SITE_CONFIG.url}/sitemap.xml`,
      `${SITE_CONFIG.url}/sitemap-images.xml`,
      `${SITE_CONFIG.url}/feed.xml`,
      `${SITE_CONFIG.url}/atom.xml`,
    ],
  };
}
