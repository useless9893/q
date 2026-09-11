import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { OGCard } from "@/lib/og-template";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const title = searchParams.get("title") || "Question Papers & Model Solutions";
  const category = searchParams.get("category") || "Previous Year Question Paper";
  const badge1 = searchParams.get("badge1") || searchParams.get("grade") || undefined;
  const badge2 = searchParams.get("badge2") || searchParams.get("board") || undefined;
  const description =
    searchParams.get("description") ||
    "Previous Years' Exam Papers, Verified Questions, Model Answers & Solutions.";

  return new ImageResponse(
    (
      <OGCard
        title={title}
        category={category}
        badge1={badge1}
        badge2={badge2}
        description={description}
      />
    ),
    {
      ...size,
    }
  );
}
