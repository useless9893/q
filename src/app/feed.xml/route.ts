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
  const buildDate = posts.length > 0 ? posts[0].mtime.toUTCString() : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const postUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;
      const pubDate = new Date(post.date).toUTCString();
      const heroImage = post.images && post.images.length > 0
        ? `${SITE_CONFIG.url}${post.images[0].src.startsWith("/") ? "" : "/"}${post.images[0].src}`
        : null;

      const mediaTags = heroImage
        ? `      <media:content url="${escapeXml(heroImage)}" medium="image" type="image/webp" />
      <media:thumbnail url="${escapeXml(heroImage)}" />`
        : "";

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description>${escapeXml(post.description)}</description>
      <dc:creator>${escapeXml(post.author || "Mohd Aftab")}</dc:creator>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.category)}</category>
${mediaTags}
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" 
     xmlns:atom="http://www.w3.org/2005/Atom"
     xmlns:content="http://purl.org/rss/1.0/modules/content/"
     xmlns:dc="http://purl.org/dc/elements/1.1/"
     xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(SITE_CONFIG.name)}</title>
    <link>${SITE_CONFIG.url}</link>
    <description>${escapeXml(SITE_CONFIG.description)}</description>
    <language>en-in</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${SITE_CONFIG.url}/feed.xml" rel="self" type="application/rss+xml"/>
    <atom:link href="https://pubsubhubbub.appspot.com/" rel="hub"/>
    <atom:link href="https://pubsubhubbub.superfeedr.com/" rel="hub"/>
${items}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
