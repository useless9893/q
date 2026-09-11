import { ImageResponse } from "next/og";
import { getAllChapters, getChapterBySlug } from "@/data/chapters";
import { OGCard } from "@/lib/og-template";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export async function generateStaticParams() {
  const chapters = getAllChapters();
  return chapters.map((c) => ({
    slug: c.slug,
  }));
}

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function OpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);

  const title = chapter ? `${chapter.chapterName} Q&A` : "Chapter Questions and Answers";
  const author = chapter ? chapter.author : "Literature Author";
  const grade = chapter ? `Class ${chapter.class}` : "School Literature";
  const subject = chapter ? chapter.subject : "Literature";

  return new ImageResponse(
    (
      <OGCard
        title={title}
        category={`Author: ${author} • ${subject}`}
        badge1={grade}
        badge2="Chapter Solutions"
        description="Textbook questions, reference-to-context (RTC) extracts, character sketches, and model answers."
        features={["RTC Questions", "Character Analysis", "Verified Board Solutions"]}
      />
    ),
    {
      ...size,
    }
  );
}
