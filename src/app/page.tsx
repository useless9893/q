"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Sparkles,
  BookOpen,
  Calculator,
  Microscope,
  Globe,
  GraduationCap,
  Award,
  Layers,
  Bookmark,
  BookmarkCheck,
  Brain,
  Zap,
  CheckCircle2,
  ArrowRight,
  LucideProps,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { getAllPapers, getPaperPath, Paper } from "@/data/papers";

type IconComponent = React.ComponentType<LucideProps>;

function getPaperIcon(paper: Paper): IconComponent {
  const combined = `${paper.subject} ${paper.title}`.toLowerCase();
  if (combined.includes("math")) return Calculator;
  if (combined.includes("bio") || combined.includes("science")) return Microscope;
  if (combined.includes("social")) return Globe;
  if (combined.includes("polytechnic")) return GraduationCap;
  if (combined.includes("iit") || combined.includes("genius")) return Award;
  if (combined.includes("fa") || combined.includes("assessment")) return Layers;
  return BookOpen;
}

export default function Home() {
  const [showTooltip, setShowTooltip] = useState(false);
  const papers = getAllPapers();

  // Tier 1 classes represented in our active dataset with their paper counts
  const availableClasses = [
    {
      title: "Class 6",
      count: papers.filter((p) => p.class === "6").length,
      description: "Middle school science and foundations.",
    },
    {
      title: "Class 8",
      count: papers.filter((p) => p.class === "8").length,
      description: "SA1, SA2, and annual papers across key subjects.",
    },
    {
      title: "Class 9",
      count: papers.filter((p) => p.class === "9").length,
      description: "Secondary board preparatory question sets.",
    },
    {
      title: "Class 10",
      count: papers.filter((p) => p.class === "10").length,
      description: "Board exam model questions and blue prints.",
    },
  ];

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
      {/*
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div
          role="note"
          aria-label="Advertisement placeholder"
          className="w-full py-6 border border-dashed border-border-subtle/80 rounded-xl bg-bg-card/30 flex flex-col items-center justify-center text-xs text-text-muted tracking-wider uppercase"
        >
          <span>Advertisement Placeholder (Leaderboard)</span>
          <span className="text-[10px] text-text-muted/60 mt-0.5">728x90 Responsive Unit</span>
        </div>
      </div>
      */}

      {/* Section 1: Available Question Papers (10 Tier 1 Verified Live Pages) */}
      <section
        aria-labelledby="available-papers-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4 border-b border-border-subtle pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-gold block mb-1">
              Verified Collection
            </span>
            <h2
              id="available-papers-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight"
            >
              Available Question Papers
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Hand-curated previous year papers and model questions with verified answer blueprints.
          </p>
        </div>

        {/* Responsive Grid: 1 col (mobile) -> 2 cols (tablet) -> 3 cols (desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {papers.map((paper) => {
            const Icon = getPaperIcon(paper);
            // Student-facing badge: actual exam type (SA1 / SA2 / FA1 / Annual) or Previous Year
            const badgeText =
              paper.examTypes && paper.examTypes.length > 0
                ? paper.examTypes.slice(0, 2).join(" / ")
                : "Previous Year";

            return (
              <Card
                key={paper.id}
                title={paper.title}
                description={`${paper.class !== "General" ? `${paper.class} • ` : ""}${paper.subject} • ${paper.board}. ${paper.years.join(", ")} papers.`}
                href={getPaperPath(paper)}
                icon={Icon}
                badge={badgeText}
              />
            );
          })}
        </div>
      </section>

      {/* Section 2: Test Your Knowledge (Interactive GK Quiz) */}
      <section
        aria-labelledby="gk-quiz-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14"
      >
        <div className="relative overflow-hidden p-1 rounded-[2rem] bg-gradient-to-r from-brand-gold/20 via-border-default to-brand-navy-light/60 border border-border-strong shadow-2xl">
          <div className="relative z-10 p-6 sm:p-10 rounded-[calc(2rem-0.25rem)] bg-bg-card flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            {/* Left Content Area */}
            <div className="space-y-4 max-w-2xl text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-gold/15 text-brand-gold border border-brand-gold/30">
                <Brain className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Interactive Practice Engine</span>
              </div>

              <h2
                id="gk-quiz-heading"
                className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-white tracking-tight leading-tight"
              >
                Test Your Knowledge —{" "}
                <span className="text-brand-gold">Interactive GK Quiz</span>
              </h2>

              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Test your general awareness with rapid 10-question quizzes across Indian
                History, Physical Geography, and General Science. Get instant results,
                learn from detailed conceptual explanations, and challenge classmates.
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-text-muted">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-bg-body/70 border border-border-subtle text-text-secondary">
                  <Zap className="w-3 h-3 text-brand-gold" />
                  Instant Score & Feedback
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-bg-body/70 border border-border-subtle text-text-secondary">
                  <CheckCircle2 className="w-3 h-3 text-success" />
                  Detailed Explanations
                </span>
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-bg-body/70 border border-border-subtle text-text-secondary">
                  <Award className="w-3 h-3 text-info" />
                  WhatsApp Shareable Score
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <Link
                  href="/gk/english"
                  className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-brand-gold text-brand-navy font-bold text-sm hover:bg-brand-gold-light active:scale-95 transition-all duration-fast shadow-glow"
                >
                  <span>Start English GK Quiz</span>
                  <div className="w-6 h-6 rounded-full bg-brand-navy/10 flex items-center justify-center transition-transform duration-fast group-hover:translate-x-1">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>

                <Link
                  href="/gk/hindi"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-brand-navy-light/80 hover:bg-brand-navy-light text-brand-white border border-border-subtle font-semibold text-sm active:scale-95 transition-all duration-fast"
                >
                  <span>🇮🇳 हिन्दी प्रश्नोत्तरी (Hindi Quiz)</span>
                </Link>
              </div>
            </div>

            {/* Right Interactive Preview Card */}
            <Link
              href="/gk/english"
              className="group block w-full max-w-sm shrink-0 p-5 rounded-2xl bg-bg-body/80 border border-border-subtle hover:border-brand-gold/60 transition-all duration-normal shadow-lg hover:shadow-glow active:scale-[0.99]"
            >
              <div className="flex items-center justify-between text-xs text-text-muted mb-3 border-b border-border-subtle/80 pb-2.5">
                <span className="text-brand-gold font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Question 1 of 10
                </span>
                <span className="px-2 py-0.5 rounded-full bg-brand-navy-light text-text-secondary border border-border-subtle">
                  Geography
                </span>
              </div>

              <p className="text-sm font-semibold text-text-primary mb-3 leading-snug group-hover:text-brand-gold transition-colors">
                Which river is known as the &apos;Dakshin Ganga&apos; (Ganges of the South)?
              </p>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg border border-border-subtle bg-bg-card/60 text-text-secondary">
                  A. Krishna
                </div>
                <div className="p-2.5 rounded-lg border border-success/40 bg-success/15 text-success font-semibold flex items-center justify-between">
                  <span>B. Godavari</span>
                  <CheckCircle2 className="w-4 h-4 text-success" />
                </div>
                <div className="p-2.5 rounded-lg border border-border-subtle bg-bg-card/60 text-text-secondary">
                  C. Cauvery
                </div>
                <div className="p-2.5 rounded-lg border border-border-subtle bg-bg-card/60 text-text-secondary">
                  D. Narmada
                </div>
              </div>

              <div className="mt-3.5 pt-2.5 border-t border-border-subtle/80 flex items-center justify-between text-[11px] text-text-muted">
                <span className="text-brand-gold font-medium">Click to Play Live Quiz</span>
                <ArrowRight className="w-3 h-3 text-text-muted group-hover:text-brand-gold group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Browse by Class (Non-linking cards with Coming Soon status) */}
      <section
        aria-labelledby="browse-classes-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-border-subtle pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-gold block mb-1">
              Curriculum Levels
            </span>
            <h2
              id="browse-classes-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight"
            >
              Browse by Class
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Class-specific hub indexes are currently being structured with comprehensive subject trees.
          </p>
        </div>

        {/* 4 Non-linking Cards for Classes that have papers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {availableClasses.map((item) => (
            <Card
              key={item.title}
              title={item.title}
              description={`${item.count} paper${item.count > 1 ? "s" : ""} available in database. Dedicated class index coming soon.`}
              icon={GraduationCap}
              badge="Coming Soon"
            />
          ))}
        </div>
      </section>

      {/* Honest "Coming Soon" Bookmark Section */}
      <section
        aria-label="Study repository update notice"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14"
      >
        <div className="p-6 sm:p-8 rounded-2xl bg-radial from-brand-navy-light/40 via-bg-card to-bg-card border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-brand-gold text-sm font-semibold">
              <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
              <span>Stay Ahead of Exam Schedules</span>
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
              📚 More papers being added daily. Bookmark this page!
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              We are actively uploading question papers for Classes 6–12, state education boards,
              polytechnic diplomas, and national talent tests. Check back regularly or press{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-bg-body border border-border-subtle text-xs text-brand-gold font-mono">
                Ctrl + D
              </kbd>{" "}
              to save QuestionBodh.
            </p>
          </div>

          <div className="shrink-0">
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-gold/15 border border-brand-gold/30 text-brand-gold font-medium text-sm select-none">
              <Bookmark className="w-4 h-4" aria-hidden="true" />
              <span>Press Ctrl + D to Bookmark</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
