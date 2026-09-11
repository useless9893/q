import { ImageResponse } from "next/og";
import { OGCard } from "@/lib/og-template";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function RootOpenGraphImage() {
  return new ImageResponse(
    (
      <OGCard
        title="Find Any Question Paper"
        category="Comprehensive Educational Repository"
        badge1="Classes 6–12"
        badge2="55+ Repositories"
        description="Previous Years' School & Board Papers, Model Question Solutions, Competitive Exams, and University Semester Question Banks."
        features={["School Classes 6–12", "State & Central Boards", "Competitive Exams & GK"]}
      />
    ),
    {
      ...size,
    }
  );
}
