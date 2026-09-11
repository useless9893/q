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
  const config = POSITION_CONFIGS[position] || POSITION_CONFIGS["in-content-1"];

  return (
    <aside
      role="region"
      aria-label={`Advertisement: ${config.label}`}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-xl border border-dashed border-border-subtle/80 bg-bg-card/25 p-4 text-center transition-colors select-none overflow-hidden",
        config.containerClasses,
        className
      )}
    >
      {/* Visual Indicator in Development/Preview */}
      <div className="flex flex-col items-center justify-center space-y-1 z-10 pointer-events-none">
        <span className="text-[10px] tracking-widest uppercase font-semibold text-text-muted/80 bg-bg-card/70 px-2 py-0.5 rounded-xs border border-border-subtle/60">
          Advertisement Placeholder • {config.label}
        </span>
        <span className="text-xs text-text-secondary font-medium">
          {config.dimensions}
        </span>
        <span className="text-[10px] text-text-muted/60">
          Slot: {slotId || `auto-${position}`} • Reserved for AdSense
        </span>
      </div>

      {/* ========================================================================= */}
      {/* GOOGLE ADSENSE LIVE UNIT CODE (UNCOMMENT WHEN ADSENSE ACCOUNT IS ACTIVE)   */}
      {/* ========================================================================= */}
      {/*
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-1221122895467043"
        data-ad-slot={slotId || "YOUR_SLOT_ID"}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      */}
    </aside>
  );
}

export default AdPlaceholder;
