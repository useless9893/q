import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

/**
 * Generates dynamic robots.txt adhering to Technical SEO and AI crawler guidelines.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ["Mediapartners-Google", "Googlebot"],
        allow: ["/"],
      },
      {
        userAgent: "*",
        allow: ["/", "/api/og"],
        disallow: ["/test-components/", "/offline"],
      },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "anthropic-ai"],
        allow: ["/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/offline"],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
