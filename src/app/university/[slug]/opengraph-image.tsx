import { ImageResponse } from "next/og";
import { getAllUniversities, getUniversityBySlug } from "@/data/universities";
import { OGCard } from "@/lib/og-template";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export async function generateStaticParams() {
  const universities = getAllUniversities();
  return universities.map((u) => ({
    slug: u.slug,
  }));
}

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function OpenGraphImage({ params }: Props) {
  const { slug } = await params;
  const university = getUniversityBySlug(slug);

  const title = university ? university.title : "University Question Papers";
  const name = university ? university.name : "University Examination";
  const state = university ? university.location.state : "India";
  const type = university ? university.universityType : "University";

  return new ImageResponse(
    (
      <OGCard
        title={title}
        category={`${name} • Semester Exam Papers`}
        badge1={type}
        badge2={state}
        description="End-Term Examinations (ETE), Mid-Term tests, course modules, and question banks."
        features={["Semester Question Banks", "Module Breakdown", "Free Study Access"]}
      />
    ),
    {
      ...size,
    }
  );
}
