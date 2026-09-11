import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** Size variant */
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  /** Whether to show the text label alongside the emblem */
  showText?: boolean;
  /** Whether to link to the homepage */
  href?: string;
  /** Additional CSS classes */
  className?: string;
  /** Optional accessible label */
  ariaLabel?: string;
}

const SIZES = {
  xs: { icon: 24, text: "text-lg", badge: "rounded-lg" },
  sm: { icon: 32, text: "text-xl", badge: "rounded-xl" },
  md: { icon: 40, text: "text-2xl", badge: "rounded-xl" },
  lg: { icon: 48, text: "text-3xl", badge: "rounded-2xl" },
  xl: { icon: 64, text: "text-4xl", badge: "rounded-2xl" },
};

/**
 * Pure SVG "Q?" Brand Emblem Mark
 * Combines the letter 'Q' (QuestionBodh) with the question mark '?' and a focal gold dot.
 * Strict abstract vector geometry — no faces or illustrations.
 */
export function LogoIcon({
  size = 36,
  className = "",
  hasBadge = true,
}: {
  size?: number;
  className?: string;
  hasBadge?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0 select-none", className)}
      aria-hidden="true"
    >
      <defs>
        {/* Navy squircle background gradient */}
        <linearGradient id="qb-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#142B46" />
          <stop offset="50%" stopColor="#0B1A2C" />
          <stop offset="100%" stopColor="#060F1B" />
        </linearGradient>

        {/* Warm gold metallic gradient */}
        <linearGradient id="qb-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="30%" stopColor="#F5D061" />
          <stop offset="70%" stopColor="#E8A817" />
          <stop offset="100%" stopColor="#B47805" />
        </linearGradient>

        {/* Subtle gold badge border */}
        <linearGradient id="qb-border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8A817" stopOpacity="0.75" />
          <stop offset="50%" stopColor="#1E3E62" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#E8A817" stopOpacity="0.25" />
        </linearGradient>

        {/* Inner subtle ambient glow */}
        <radialGradient id="qb-ambient" cx="48%" cy="45%" r="45%">
          <stop offset="0%" stopColor="#E8A817" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#E8A817" stopOpacity="0" />
        </radialGradient>
      </defs>

      {hasBadge && (
        <>
          {/* Squircle Badge Background */}
          <rect
            x="4"
            y="4"
            width="92"
            height="92"
            rx="26"
            fill="url(#qb-bg-grad)"
            stroke="url(#qb-border-grad)"
            strokeWidth="2.5"
          />
          {/* Subtle Ambient Glow */}
          <circle cx="48" cy="46" r="32" fill="url(#qb-ambient)" />
        </>
      )}

      {/* Abstract 'Q' Loop — Radiant Warm Gold */}
      <circle
        cx="47"
        cy="45"
        r="26"
        stroke="url(#qb-gold-grad)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* 'Q' Diagonal Tail — Dynamic Angled Cut in Warm Gold */}
      <path
        d="M61 59L76 74"
        stroke="url(#qb-gold-grad)"
        strokeWidth="7.5"
        strokeLinecap="round"
      />

      {/* Abstract '?' Question Mark Hook — High Contrast Clean Crisp White */}
      <path
        d="M39 36C39 30.5 43.5 27 48.5 27C53.8 27 57.5 30.5 57.5 35.5C57.5 40.5 52 43 48.5 46.5V50"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* '?' Question Mark Dot — Golden Focal Point */}
      <circle
        cx="48.5"
        cy="57"
        r="3.5"
        fill="url(#qb-gold-grad)"
      />
    </svg>
  );
}

/**
 * Full QuestionBodh Brand Logo Component
 * Combines the "Q?" vector emblem with the "QuestionBodh" typography.
 */
export function Logo({
  size = "sm",
  showText = true,
  href = "/",
  className = "",
  ariaLabel = "QuestionBodh Home",
}: LogoProps) {
  const config = SIZES[size];

  const content = (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 group transition-transform duration-fast active:scale-[0.98]",
        className
      )}
    >
      <span className="relative flex items-center justify-center transition-transform duration-normal group-hover:scale-105">
        <LogoIcon size={config.icon} />
      </span>

      {showText && (
        <span
          className={cn(
            "font-outfit font-bold tracking-tight text-brand-white leading-none select-none transition-colors duration-fast",
            config.text
          )}
        >
          Question
          <span className="text-brand-gold group-hover:text-brand-gold-light transition-colors duration-fast">
            Bodh
          </span>
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-lg inline-flex items-center"
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return content;
}
