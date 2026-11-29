import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

export interface PostDownload {
  title: string;
  url: string;
  size?: string;
  examType?: string;
}

export interface PostImage {
  src: string;
  alt: string;
  title?: string;
}

export interface PostFAQ {
  question: string;
  answer: string;
}

export interface PostSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  grade?: string;
  subject?: string;
  hasDownloads: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  grade?: string;
  subject?: string;
  keywords: string[];
  downloads: PostDownload[];
  images: PostImage[];
  faqs: PostFAQ[];
  content: string;
  htmlContent: string;
  mtime: Date;
}

const postsDirectory = path.join(process.cwd(), "content/posts");

marked.use({
  gfm: true,
  renderer: {
    table(this: any, token: any) {
      const html = marked.Renderer.prototype.table.call(this, token);
      return `<div class="table-wrapper">${html}</div>\n`;
    },
  },
});

export function markdownToHtml(md: string): string {
  return marked.parse(md) as string;
}

export function getPostSummaries(): PostSummary[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const filenames = fs.readdirSync(postsDirectory);
  const summaries: PostSummary[] = [];

  for (const filename of filenames) {
    if (!filename.endsWith(".md")) continue;

    const fullPath = path.join(postsDirectory, filename);
    const fileContent = fs.readFileSync(fullPath, "utf-8");
    const stat = fs.statSync(fullPath);
    const { data } = matter(fileContent);

    if (!data.title) continue;

    const slug = filename.replace(/\.md$/, "");
    const rawDownloads = Array.isArray(data.downloads) ? data.downloads : [];

    summaries.push({
      slug: data.slug || slug,
      title: data.title || slug,
      description: data.description || "",
      date: data.date || stat.mtime.toISOString().split("T")[0],
      category: data.category || "Question Papers",
      grade: data.grade || "",
      subject: data.subject || "",
      hasDownloads: rawDownloads.length > 0,
    });
  }

  return summaries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
    return [];
  }

  const filenames = fs.readdirSync(postsDirectory);
  const posts: BlogPost[] = [];

  for (const filename of filenames) {
    if (!filename.endsWith(".md")) continue;

    const fullPath = path.join(postsDirectory, filename);
    const fileContent = fs.readFileSync(fullPath, "utf-8");
    const stat = fs.statSync(fullPath);
    const { data, content } = matter(fileContent);

    // Skip drafts or un-frontmattered markdown files
    if (!data.title) continue;

    const slug = filename.replace(/\.md$/, "");

    // Extract all images embedded in markdown
    const images: PostImage[] = [];
    const imgRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
    let imgMatch: RegExpExecArray | null;
    while ((imgMatch = imgRegex.exec(content)) !== null) {
      images.push({
        alt: imgMatch[1],
        src: imgMatch[2],
        title: data.title || slug,
      });
    }

    // Extract FAQs if present
    const faqs = extractFAQs(content);

    // Normalize download links (supports both 'url' and 'file' schemas)
    const rawDownloads = Array.isArray(data.downloads) ? data.downloads : [];
    const downloads: PostDownload[] = rawDownloads.map((d: any) => ({
      title: d.title || "Question Paper PDF",
      url: d.url || d.file || "",
      size: d.size,
      examType: d.examType || d.type,
    }));

    posts.push({
      slug: data.slug || slug,
      title: data.title || slug,
      description: data.description || "",
      date: data.date || stat.mtime.toISOString().split("T")[0],
      author: data.author || "Mohd Aftab",
      category: data.category || "Question Papers",
      grade: data.grade || "",
      subject: data.subject || "",
      keywords: Array.isArray(data.keywords) ? data.keywords : [],
      downloads,
      images,
      faqs,
      content,
      htmlContent: markdownToHtml(content),
      mtime: stat.mtime,
    });
  }

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function extractFAQs(content: string): PostFAQ[] {
  const faqMatch = content.match(/##\s*(?:Frequently Asked Questions|FAQ)[\s\S]*?(?=\n##\s|\Z)/i);
  if (!faqMatch) return [];

  const faqText = faqMatch[0];
  const faqs: PostFAQ[] = [];

  // Pattern 1: **Question?** Answer
  const boldRegex = /\*\*([^*\n]+\?)\*\*[\r\n]+([\s\S]*?)(?=(?:\*\*[^*\n]+\?\*\*|###|\Z))/g;
  let match: RegExpExecArray | null;
  while ((match = boldRegex.exec(faqText)) !== null) {
    const question = match[1].trim();
    const answer = match[2].trim().replace(/\r?\n+/g, " ");
    if (question && answer) {
      faqs.push({ question, answer });
    }
  }

  // Pattern 2: ### Question? Answer
  if (faqs.length === 0) {
    const headingRegex = /###\s*([^#\n]+\?)[\r\n]+([\s\S]*?)(?=(?:###|\Z))/g;
    while ((match = headingRegex.exec(faqText)) !== null) {
      const question = match[1].trim();
      const answer = match[2].trim().replace(/\r?\n+/g, " ");
      if (question && answer) {
        faqs.push({ question, answer });
      }
    }
  }

  return faqs;
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const allPosts = getAllPosts();
  const current = allPosts.find((p) => p.slug === currentSlug);
  if (!current) return allPosts.filter((p) => p.slug !== currentSlug).slice(0, limit);

  // Score posts by relevance: same grade (+3), same subject (+3), same category (+1)
  const scored = allPosts
    .filter((p) => p.slug !== currentSlug)
    .map((p) => {
      let score = 0;
      if (current.grade && p.grade && current.grade === p.grade) score += 3;
      if (current.subject && p.subject && current.subject.toLowerCase().includes(p.subject.toLowerCase())) score += 3;
      if (p.category === current.category) score += 1;
      return { post: p, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.post);
}

export function getPostBySlug(slug: string): BlogPost | null {
  const posts = getAllPosts();
  return posts.find((p) => p.slug === slug) || null;
}

