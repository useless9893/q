import fs from "fs";
import path from "path";
import matter from "gray-matter";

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

/**
 * Lightweight, zero-dependency Markdown-to-HTML parser.
 * Handles headers, paragraphs, bold, italic, blockquotes, lists, links, code, and tables.
 */
export function markdownToHtml(md: string): string {
  const lines = md.split(/\r?\n/);
  const htmlLines: string[] = [];
  let inList: "ul" | "ol" | null = null;
  let inBlockquote = false;
  let inTable = false;
  let imageCount = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Close open list if line is empty or not list
    if (inList && !line.trim().startsWith("- ") && !line.trim().startsWith("* ") && !/^\d+\.\s/.test(line.trim())) {
      htmlLines.push(inList === "ul" ? "</ul>" : "</ol>");
      inList = null;
    }

    // Close blockquote
    if (inBlockquote && !line.startsWith(">")) {
      htmlLines.push("</blockquote>");
      inBlockquote = false;
    }

    // Close table if line does not contain table pipe
    if (inTable && (!line.trim().startsWith("|") || !line.trim().endsWith("|"))) {
      htmlLines.push("</tbody></table></div>");
      inTable = false;
    }

    if (!line.trim()) {
      continue;
    }

    // Markdown Table handling
    if (line.trim().startsWith("|") && line.trim().endsWith("|")) {
      const cells = line
        .trim()
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim());

      // Check if separator line (e.g. |---|---|---|)
      if (cells.every((c) => /^:?-+:?$/.test(c))) {
        continue;
      }

      if (!inTable) {
        inTable = true;
        htmlLines.push('<div class="overflow-x-auto my-6"><table class="w-full text-left text-sm border-collapse border border-border-subtle bg-bg-card rounded-xl overflow-hidden shadow-sm">');
        htmlLines.push('<thead class="bg-brand-navy-light text-brand-gold font-semibold border-b border-border-subtle"><tr>');
        cells.forEach((c) => {
          htmlLines.push(`<th class="py-3 px-4">${formatInline(c)}</th>`);
        });
        htmlLines.push("</tr></thead><tbody>");
        continue;
      } else {
        htmlLines.push('<tr class="border-b border-border-subtle hover:bg-bg-card-hover transition-colors">');
        cells.forEach((c) => {
          htmlLines.push(`<td class="py-3 px-4 text-text-secondary">${formatInline(c)}</td>`);
        });
        htmlLines.push("</tr>");
        continue;
      }
    }

    // Standalone Image: ![alt](url)
    const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const alt = imgMatch[1];
      const src = imgMatch[2];
      const isFirstImage = imageCount === 0;
      imageCount++;

      htmlLines.push(`
        <figure class="my-8">
          <img
            src="${src}"
            alt="${alt}"
            width="1200"
            height="669"
            class="rounded-2xl border border-border-subtle w-full object-cover shadow-lg max-h-[500px]"
            ${isFirstImage ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}
          />
          ${alt ? `<figcaption class="text-xs text-text-muted text-center mt-2 italic">${alt}</figcaption>` : ""}
        </figure>
      `);
      continue;
    }

    // Headings
    if (line.startsWith("### ")) {
      htmlLines.push(`<h3 class="text-xl font-bold text-text-primary mt-8 mb-3 font-heading">${formatInline(line.slice(4))}</h3>`);
      continue;
    }
    if (line.startsWith("## ")) {
      htmlLines.push(`<h2 class="text-2xl font-bold text-text-primary mt-10 mb-4 pb-2 border-b border-border-subtle font-heading">${formatInline(line.slice(3))}</h2>`);
      continue;
    }
    if (line.startsWith("# ")) {
      htmlLines.push(`<h1 class="text-3xl font-extrabold text-text-primary mt-6 mb-4 font-heading">${formatInline(line.slice(2))}</h1>`);
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      if (!inBlockquote) {
        htmlLines.push(`<blockquote class="border-l-4 border-brand-gold pl-4 py-2 my-4 bg-brand-navy-light/30 rounded-r text-text-secondary italic">`);
        inBlockquote = true;
      }
      htmlLines.push(`<p class="mb-1">${formatInline(line.slice(2))}</p>`);
      continue;
    }

    // Unordered list
    if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
      if (!inList) {
        htmlLines.push(`<ul class="list-disc list-inside space-y-2 my-4 text-text-secondary">`);
        inList = "ul";
      }
      htmlLines.push(`<li>${formatInline(line.trim().slice(2))}</li>`);
      continue;
    }

    // Ordered list
    const olMatch = line.trim().match(/^(\d+)\.\s+(.*)$/);
    if (olMatch) {
      if (!inList) {
        htmlLines.push(`<ol class="list-decimal list-inside space-y-2 my-4 text-text-secondary">`);
        inList = "ol";
      }
      htmlLines.push(`<li>${formatInline(olMatch[2])}</li>`);
      continue;
    }

    // Regular paragraph
    htmlLines.push(`<p class="text-text-secondary leading-relaxed my-4">${formatInline(line)}</p>`);
  }

  if (inTable) {
    htmlLines.push("</tbody></table></div>");
  }
  if (inList) {
    htmlLines.push(inList === "ul" ? "</ul>" : "</ol>");
  }
  if (inBlockquote) {
    htmlLines.push("</blockquote>");
  }

  return htmlLines.join("\n");
}

function formatInline(text: string): string {
  return text
    // bold
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-text-primary">$1</strong>')
    .replace(/__(.*?)__/g, '<strong class="font-semibold text-text-primary">$1</strong>')
    // italic
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/_(.*?)_/g, "<em>$1</em>")
    // images inline if any
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="rounded-xl my-4 border border-border-subtle" loading="lazy" decoding="async" />')
    // links [text](url)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-brand-gold hover:text-brand-gold-light underline font-medium">$1</a>')
    // inline code `code`
    .replace(/`([^`]+)`/g, '<code class="bg-brand-navy-light text-brand-gold px-1.5 py-0.5 rounded text-sm font-mono">$1</code>');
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
      downloads: Array.isArray(data.downloads) ? data.downloads : [],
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

