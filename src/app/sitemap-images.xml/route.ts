import { NextResponse } from "next/server";
import { getAllPosts } from "@/lib/blog";
import { SITE_CONFIG } from "@/lib/constants";

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = getAllPosts();

  const urlEntries = posts
    .filter((post) => post.images.length > 0)
    .map((post) => {
      const pageLoc = `${SITE_CONFIG.url}/blog/${post.slug}`;
      const lastMod = post.mtime.toISOString();

      const imageTags = post.images
        .map((img) => {
          const imgUrl = `${SITE_CONFIG.url}${img.src.startsWith("/") ? "" : "/"}${img.src}`;
          return `    <image:image>
      <image:loc>${escapeXml(imgUrl)}</image:loc>
      <image:title>${escapeXml(post.title)}</image:title>
      <image:caption>${escapeXml(img.alt || post.title)}</image:caption>
    </image:image>`;
        })
        .join("\n");

      return `  <url>
    <loc>${escapeXml(pageLoc)}</loc>
    <lastmod>${lastMod}</lastmod>
${imageTags}
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(SITE_CONFIG.url)}</loc>
    <image:image>
      <image:loc>${escapeXml(SITE_CONFIG.url)}/sociobodh-logo.webp</image:loc>
      <image:title>QuestionBodh Academic Question Papers</image:title>
      <image:caption>QuestionBodh Academic Resource Platform and Examination Repository Logo</image:caption>
    </image:image>
  </url>
${urlEntries}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
