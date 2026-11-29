import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { getAllPosts } from "@/lib/blog";

/**
 * Generates dynamic sitemap conforming to Google Search Console & International SEO guidelines.
 * Uses real post modification times (mtime) and includes hreflang alternate declarations.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const pageUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;
    const subjectLower = (post.subject || "").toLowerCase();
    const titleLower = post.title.toLowerCase();

    const languages: Record<string, string> = {
      "en-IN": pageUrl,
      "en": pageUrl,
      "x-default": pageUrl,
    };

    if (subjectLower.includes("hindi") || titleLower.includes("hindi") || titleLower.includes("kavyansh")) {
      languages["hi-IN"] = pageUrl;
      languages["hi"] = pageUrl;
    } else if (subjectLower.includes("telugu") || titleLower.includes("telugu")) {
      languages["te-IN"] = pageUrl;
      languages["te"] = pageUrl;
    } else if (subjectLower.includes("bengali") || titleLower.includes("bengali")) {
      languages["bn-IN"] = pageUrl;
      languages["bn"] = pageUrl;
    } else if (subjectLower.includes("urdu") || titleLower.includes("urdu")) {
      languages["ur-IN"] = pageUrl;
      languages["ur"] = pageUrl;
    } else if (subjectLower.includes("sanskrit") || titleLower.includes("sanskrit")) {
      languages["sa-IN"] = pageUrl;
      languages["sa"] = pageUrl;
    }

    return {
      url: pageUrl,
      lastModified: post.mtime,
      changeFrequency: "weekly",
      priority: 0.9,
      images: post.images.map((img) => `${SITE_CONFIG.url}${img.src}`),
      alternates: {
        languages,
      },
    };
  });

  const makeStaticAlternates = (url: string) => ({
    languages: {
      "en-IN": url,
      "en": url,
      "x-default": url,
    },
  });

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: posts.length > 0 ? posts[0].mtime : new Date("2026-11-08"),
      changeFrequency: "daily",
      priority: 1.0,
      alternates: makeStaticAlternates(SITE_CONFIG.url),
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: makeStaticAlternates(`${SITE_CONFIG.url}/about`),
    },
    {
      url: `${SITE_CONFIG.url}/contact`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: makeStaticAlternates(`${SITE_CONFIG.url}/contact`),
    },
    {
      url: `${SITE_CONFIG.url}/privacy-policy`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: makeStaticAlternates(`${SITE_CONFIG.url}/privacy-policy`),
    },
    {
      url: `${SITE_CONFIG.url}/terms-of-service`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: makeStaticAlternates(`${SITE_CONFIG.url}/terms-of-service`),
    },
    {
      url: `${SITE_CONFIG.url}/disclaimer`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: makeStaticAlternates(`${SITE_CONFIG.url}/disclaimer`),
    },
  ];

  return [...staticPages, ...postEntries];
}
