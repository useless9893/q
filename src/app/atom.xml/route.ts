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
  const updatedDate = posts.length > 0 ? posts[0].mtime.toISOString() : new Date().toISOString();

  const entries = posts
    .map((post) => {
      const postUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;
      const published = new Date(post.date).toISOString();
      const updated = post.mtime.toISOString();

      return `  <entry>
    <id>${postUrl}</id>
    <title>${escapeXml(post.title)}</title>
    <link rel="alternate" href="${postUrl}" />
    <summary>${escapeXml(post.description)}</summary>
    <published>${published}</published>
    <updated>${updated}</updated>
    <author>
      <name>${escapeXml(post.author || "Mohd Aftab")}</name>
      <uri>${SITE_CONFIG.url}/about</uri>
    </author>
    <category term="${escapeXml(post.category)}" />
  </entry>`;
    })
    .join("\n");

  const atom = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${SITE_CONFIG.url}/</id>
  <title>${escapeXml(SITE_CONFIG.name)}</title>
  <subtitle>${escapeXml(SITE_CONFIG.description)}</subtitle>
  <updated>${updatedDate}</updated>
  <link rel="self" href="${SITE_CONFIG.url}/atom.xml" />
  <link rel="alternate" href="${SITE_CONFIG.url}" />
  <link rel="hub" href="https://pubsubhubbub.appspot.com/" />
  <link rel="hub" href="https://pubsubhubbub.superfeedr.com/" />
  <author>
    <name>Mohd Aftab</name>
    <email>questionbodh@gmail.com</email>
    <uri>${SITE_CONFIG.url}/about</uri>
  </author>
${entries}
</feed>`;

  return new NextResponse(atom, {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
