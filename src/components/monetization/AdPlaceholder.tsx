import React from "react";
import { cn } from "@/lib/utils";

export type AdPosition =
  | "below-header"
  | "in-content-1"
  | "in-content-2"
  | "sidebar-top"
  | "sidebar-bottom"
  | "before-footer";

export interface AdPlaceholderProps {
  position: AdPosition;
  slotId?: string;
  className?: string;
}

const POSITION_CONFIGS: Record<
  AdPosition,
  {
    label: string;
    format: string;
    dimensions: string;
    containerClasses: string;
  }
> = {
  "below-header": {
    label: "Header Leaderboard",
    format: "Horizontal Banner",
    dimensions: "728x90 or Responsive Leaderboard",
    containerClasses: "w-full min-h-[90px] sm:min-h-[100px] py-4",
  },
  "in-content-1": {
    label: "In-Content Primary",
    format: "Fluid In-Article Unit",
    dimensions: "Responsive (336x280 / 300x250 / Auto)",
    containerClasses: "w-full min-h-[250px] sm:min-h-[280px] my-6",
  },
  "in-content-2": {
    label: "In-Content Secondary",
    format: "Fluid In-Article Unit",
    dimensions: "Responsive (336x280 / 300x250 / Auto)",
    containerClasses: "w-full min-h-[250px] sm:min-h-[280px] my-6",
  },
  "sidebar-top": {
    label: "Sidebar Medium Rectangle",
    format: "Display Ad Unit",
    dimensions: "300x250 Medium Rectangle",
    containerClasses: "w-full min-h-[250px] max-w-[320px] mx-auto my-4",
  },
  "sidebar-bottom": {
    label: "Sidebar Sticky Skyscraper",
    format: "Half-Page / Skyscraper",
    dimensions: "300x600 or 160x600 Sticky Unit",
    containerClasses: "w-full min-h-[300px] lg:min-h-[600px] max-w-[320px] mx-auto my-4 sticky top-24",
  },
  "before-footer": {
    label: "Above Footer Banner",
    format: "Horizontal Wide Banner",
    dimensions: "970x250 / 728x90 Responsive Banner",
    containerClasses: "w-full min-h-[100px] sm:min-h-[140px] my-8",
  },
};

/**
 * AdPlaceholder Component (Phase 11.1)
 *
 * Provides standardized ad placement slots across QuestionBodh templates with
 * reserved dimensions to prevent Cumulative Layout Shift (CLS).
 *
 * HOW TO ACTIVATE LIVE ADS ONCE ADSENSE IS APPROVED:
 * ----------------------------------------------------
 * 1. Ensure the AdSense script is enabled in `src/app/layout.tsx`.
 * 2. In this component, uncomment the `<ins className="adsbygoogle" ... />` block.
 * 3. Add your AdSense publisher client ID (e.g. `ca-pub-XXXXXXXXXXXXXXXX`) and slot ID.
 * 4. Add `(window.adsbygoogle = window.adsbygoogle || []).push({});` in a useEffect hook.
 */
export function AdPlaceholder({ position, slotId, className }: AdPlaceholderProps) {
  // ADSENSE PENDING APPROVAL:
  // Returning null completely disables all ad placeholder boxes across all pages.
  // This ensures Google AdSense reviewers and visitors do NOT see empty boxes,
  // preventing policy rejections for "Low Value Content" or "Site Under Construction".
  // Once AdSense approval is granted, remove `return null;` to re-enable ad slots.
  return null;
}

export default AdPlaceholder;
