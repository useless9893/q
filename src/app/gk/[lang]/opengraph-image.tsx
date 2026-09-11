import { ImageResponse } from "next/og";
import { OGCard } from "@/lib/og-template";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export async function generateStaticParams() {
  return [{ lang: "english" }, { lang: "hindi" }];
}

interface Props {
  params: Promise<{
    lang: string;
  }>;
}

export default async function OpenGraphImage({ params }: Props) {
  const { lang } = await params;
  const isHindi = lang === "hindi";

  const title = isHindi
    ? "सामान्य ज्ञान प्रश्नोत्तरी (GK Quiz in Hindi)"
    : "General Knowledge (GK) Questions & Quiz";
  const subtitle = isHindi
    ? "इतिहास, भूगोल और सामान्य विज्ञान के महत्वपूर्ण वस्तुनिष्ठ प्रश्न और उत्तर"
    : "Multiple Choice Practice Questions covering History, Geography, and Science with Explanations.";

  return new ImageResponse(
    (
      <OGCard
        title={title}
        category="Daily Practice Test • 2024–2025 Edition"
        badge1={isHindi ? "हिन्दी (Hindi)" : "English"}
        badge2="All Exams"
        description={subtitle}
        features={["Live Score Tracker", "Instant Explanations", "Free Quiz Engine"]}
      />
    ),
    {
      ...size,
    }
  );
}
