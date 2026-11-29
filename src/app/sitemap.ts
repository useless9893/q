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

    return {
      url: pageUrl,
      lastModified: post.mtime,
      changeFrequency: "weekly",
      priority: 0.9,
      images: post.images.map((img) => `${SITE_CONFIG.url}${img.src}`),
      alternates: {
        languages: {
          "en-IN": pageUrl,
          "en": pageUrl,
          "x-default": pageUrl,
        },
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
