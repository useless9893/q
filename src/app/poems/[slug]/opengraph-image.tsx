import { ImageResponse } from "next/og";
import { getAllPoems, getPoemBySlug } from "@/data/poems";
import { OGCard } from "@/lib/og-template";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export async function generateStaticParams() {
  const poems = getAllPoems();
  return poems.map((p) => ({
    slug: p.slug,
  }));
}

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function OpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const poem = getPoemBySlug(slug);

  const title = poem ? poem.title : "Hindi Unseen Poems with Questions and Answers";
  const hindiTitle = poem ? poem.hindiTitle : "अपठित काव्यांश प्रश्न-उत्तर";
  const grade = poem ? `Class ${poem.class}` : "School Literature";

  return new ImageResponse(
    (
      <OGCard
        title={title}
        category={hindiTitle}
        badge1={grade}
        badge2="Hindi Sahitya"
        description="Comprehension stanzas, reference to context, objective & short answer solutions."
        features={["Poem Stanzas", "Solved Answers", "Exam Preparation"]}
      />
    ),
    {
      ...size,
    }
  );
}
