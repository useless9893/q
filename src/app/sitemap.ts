import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { getAllPosts } from "@/lib/blog";

/**
 * Generates dynamic sitemap conforming to Google Search Console guidelines.
 * Uses real post modification times (mtime) instead of fake currentDate.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_CONFIG.url}/blog/${post.slug}`,
    lastModified: post.mtime,
    changeFrequency: "weekly",
    priority: 0.9,
    images: post.images.map((img) => `${SITE_CONFIG.url}${img.src}`),
  }));

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: posts.length > 0 ? posts[0].mtime : new Date("2026-11-08"),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified: new Date("2026-11-08"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/contact`,
      lastModified: new Date("2026-11-08"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/privacy-policy`,
      lastModified: new Date("2026-11-08"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/terms-of-service`,
      lastModified: new Date("2026-11-08"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/disclaimer`,
      lastModified: new Date("2026-11-08"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  return [...staticPages, ...postEntries];
}
