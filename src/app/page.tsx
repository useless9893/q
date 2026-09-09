"use client";

import { useState } from "react";
import { Search, Sparkles } from "lucide-react";

export default function Home() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-16 lg:py-24">
        {/* Subtle Radial Gradient Surface */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(20, 41, 82, 0.55) 0%, rgba(7, 14, 31, 0.95) 75%, #070E1F 100%)",
          }}
          aria-hidden="true"
        />

        {/* Subtle CSS Dot Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgba(232,168,23,0.12)_1px,transparent_1px)] [background-size:28px_28px]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          {/* Eyebrow / Launch Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-brand-navy-light/90 text-brand-gold border border-border-subtle shadow-sm mb-6 animate-in fade-in duration-700 select-none">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>Welcome to QuestionBodh</span>
          </div>

          {/* H1 Heading */}
          <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-white leading-[1.15] max-w-4xl">
            Find Any{" "}
            <span className="text-brand-gold drop-shadow-[0_0_24px_rgba(232,168,23,0.25)]">
              Question Paper
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto">
            Your one-stop hub for question papers across all classes, boards, and
            competitive exams
          </p>

          {/* Search Bar Container */}
          <div className="relative mt-8 sm:mt-10 w-full max-w-xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setShowTooltip(true);
              }}
              className="relative flex items-center rounded-full bg-bg-card/90 border border-border-default hover:border-border-strong focus-within:border-brand-gold focus-within:ring-4 focus-within:ring-brand-gold/15 shadow-lg transition-all duration-normal px-4 py-2 sm:py-2.5 gap-3"
            >
              <Search
                className="w-5 h-5 text-text-muted transition-colors duration-fast group-focus-within:text-brand-gold shrink-0 ml-1"
                aria-hidden="true"
              />
              <input
                type="text"
                placeholder="Search by class, subject, or exam..."
                onFocus={() => setShowTooltip(true)}
                onBlur={() => {
                  // Small timeout to let any click register smoothly
                  setTimeout(() => setShowTooltip(false), 250);
                }}
                onChange={() => setShowTooltip(true)}
                className="w-full bg-transparent text-sm sm:text-base text-text-primary placeholder:text-text-muted focus:outline-none"
                aria-label="Search by class, subject, or exam"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full px-4 sm:px-5 py-2 bg-brand-gold text-brand-navy font-semibold text-xs sm:text-sm hover:bg-brand-gold-light active:scale-95 transition-all duration-fast cursor-pointer shadow-sm"
              >
                Search
              </button>
            </form>

            {/* Subtle "Coming Soon" Tooltip on Click / Focus / Type */}
            {showTooltip && (
              <div
                role="status"
                aria-live="polite"
                className="absolute left-1/2 -translate-x-1/2 mt-3 px-3.5 py-1.5 rounded-full bg-brand-navy-light text-brand-gold text-xs font-medium border border-border-default shadow-md animate-in fade-in slide-in-from-top-1 duration-fast whitespace-nowrap"
              >
                🔍 Search index is being calibrated — full lookup coming soon!
              </div>
            )}
          </div>

          {/* Honest Status Note Below Search */}
          <p className="mt-8 text-xs sm:text-sm text-text-muted font-medium flex items-center justify-center gap-1.5">
            <span>🚀 We&apos;re building something amazing. More papers coming soon!</span>
          </p>
        </div>
      </section>

      {/* <!-- ADSENSE: Below-hero leaderboard ad placeholder --> */}
    </>
  );
}
