import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { getAllPapers, getPaperPath } from "@/data/papers";
import { getAllUniversities } from "@/data/universities";
import { getAllPoems } from "@/data/poems";
import { getAllExams } from "@/data/exams";
import { getAllChapters } from "@/data/chapters";
import { getAllBoardPapers } from "@/data/boards";

/**
 * Generates an automated XML sitemap conforming to Google Search Console
 * and Schema.org technical guidelines.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();
  const papers = getAllPapers();
  const universities = getAllUniversities();
  const poems = getAllPoems();
  const exams = getAllExams();
  const chapters = getAllChapters();
  const boardPapers = getAllBoardPapers();

  const paperEntries: MetadataRoute.Sitemap = papers.map((paper) => ({
    url: `${SITE_CONFIG.url}${getPaperPath(paper)}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const boardEntries: MetadataRoute.Sitemap = boardPapers.map((bp) => ({
    url: `${SITE_CONFIG.url}${bp.fullPath}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const universityEntries: MetadataRoute.Sitemap = universities.map((u) => ({
    url: `${SITE_CONFIG.url}/university/${u.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const poemEntries: MetadataRoute.Sitemap = poems.map((poem) => ({
    url: `${SITE_CONFIG.url}/poems/${poem.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const examEntries: MetadataRoute.Sitemap = exams.map((exam) => ({
    url: `${SITE_CONFIG.url}${exam.fullPath}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const chapterEntries: MetadataRoute.Sitemap = chapters.map((chapter) => ({
    url: `${SITE_CONFIG.url}/chapter-questions/${chapter.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const gkEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_CONFIG.url}/gk`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/gk/english`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/gk/hindi`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  const legalEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_CONFIG.url}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_CONFIG.url}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_CONFIG.url}/privacy-policy`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/terms-of-service`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_CONFIG.url}/disclaimer`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const hubEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_CONFIG.url}/board`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/competitive-exams`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/university`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/chapter-questions`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/question-papers`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const allEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...hubEntries,
    ...legalEntries,
    ...paperEntries,
    ...boardEntries,
    ...universityEntries,
    ...poemEntries,
    ...examEntries,
    ...chapterEntries,
    ...gkEntries,
  ];

  // Deduplicate entries by unique URL to maintain strict technical SEO compliance
  const seenUrls = new Set<string>();
  return allEntries.filter((entry) => {
    if (seenUrls.has(entry.url)) return false;
    seenUrls.add(entry.url);
    return true;
  });
}
