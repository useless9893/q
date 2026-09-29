"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
  Building2,
  ChevronRight,
  HelpCircle,
  FileText,
  MapPin,
  TrendingUp,
  LucideProps,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { getAllPapers, getPaperPath, Paper } from "@/data/papers";
import { getAllBoardPapers } from "@/data/boards";
import { getAllExams } from "@/data/exams";
import { getAllUniversities } from "@/data/universities";
import { getAllChapters } from "@/data/chapters";
import { AdPlaceholder } from "@/components/monetization/AdPlaceholder";
import { EmailSignup } from "@/components/monetization/EmailSignup";
import { SITE_CONFIG } from "@/lib/constants";

type IconComponent = React.ComponentType<LucideProps>;

function getPaperIcon(paper: Paper): IconComponent {
  const combined = `${paper.subject} ${paper.title}`.toLowerCase();
  if (combined.includes("math")) return Calculator;
  if (combined.includes("bio") || combined.includes("chem") || combined.includes("science")) return Microscope;
  if (combined.includes("social") || combined.includes("geography") || combined.includes("history")) return Globe;
  if (combined.includes("poem") || combined.includes("hindi") || combined.includes("bengali") || combined.includes("english") || combined.includes("sanskrit") || combined.includes("urdu") || combined.includes("telugu")) return BookOpen;
  return FileText;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);

  const papers = getAllPapers();
  const boardPapers = getAllBoardPapers();
  const exams = getAllExams();
  const universities = getAllUniversities();
  const chapters = getAllChapters();

  // Top 6 Popular Papers sorted by search volume
  const popularPapers = [...papers]
    .sort((a, b) => (b.totalCombinedVolume || 0) - (a.totalCombinedVolume || 0))
    .slice(0, 6);

  // Filter search results across all content hubs
  const searchResults = searchQuery.trim()
    ? [
        ...papers.map((p) => ({
          title: p.title,
          href: getPaperPath(p),
          category: `Class ${p.class} • ${p.subject}`,
          type: "Question Paper",
        })),
        ...boardPapers.map((b) => ({
          title: b.title,
          href: b.fullPath,
          category: `${b.state} • ${b.boardName}`,
          type: "Board Exam",
        })),
        ...exams.map((e) => ({
          title: e.title,
          href: e.fullPath,
          category: `${e.category} • ${e.conductingBody}`,
          type: "Competitive Exam",
        })),
        ...universities.map((u) => ({
          title: u.title,
          href: `/university/${u.slug}`,
          category: `${u.universityType} • ${u.name}`,
          type: "University",
        })),
        ...chapters.map((c) => ({
          title: `${c.chapterName} Q&A`,
          href: `/chapter-questions/${c.slug}`,
          category: `${c.subject} • ${c.author}`,
          type: "Chapter Q&A",
        })),
      ]
        .filter((item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 6)
    : [];

  // Browse by Class structure: Real working links to real papers
  const classBreakdown = [
    {
      grade: "Class 6",
      count: papers.filter((p) => p.class === "6").length,
      sampleHref: "/question-papers/class-6/science",
      highlight: "Model Papers with PDF",
      subjectLinks: [
        { name: "Science", href: "/question-papers/class-6/science" },
        { name: "Maths", href: "/question-papers/class-6/maths" },
        { name: "Social", href: "/question-papers/class-6/social" },
        { name: "English", href: "/question-papers/class-6/english" },
      ],
    },
    {
      grade: "Class 7",
      count: papers.filter((p) => p.class === "7").length,
      sampleHref: "/question-papers/class-7/hindi",
      highlight: "Term & Annual",
      subjectLinks: [
        { name: "Hindi", href: "/question-papers/class-7/hindi" },
        { name: "English", href: "/question-papers/class-7/english" },
        { name: "All Subjects", href: "/question-papers/class-7/all-subjects" },
      ],
    },
    {
      grade: "Class 8",
      count: papers.filter((p) => p.class === "8").length,
      sampleHref: "/question-papers/class-8/biology",
      highlight: "Biology & Social Science PDFs",
      subjectLinks: [
        { name: "Biology", href: "/question-papers/class-8/biology" },
        { name: "Social Science", href: "/question-papers/class-8/social" },
        { name: "Maths", href: "/question-papers/class-8/maths" },
        { name: "Hindi", href: "/question-papers/class-8/hindi" },
        { name: "Physics", href: "/question-papers/class-8/physics" },
      ],
    },
    {
      grade: "Class 9",
      count: papers.filter((p) => p.class === "9").length,
      sampleHref: "/question-papers/class-9/english",
      highlight: "Board Prep",
      subjectLinks: [
        { name: "Bengali", href: "/question-papers/class-9/bengali" },
        { name: "English", href: "/question-papers/class-9/english" },
        { name: "Maths", href: "/question-papers/class-9/maths" },
      ],
    },
    {
      grade: "Class 10",
      count: papers.filter((p) => p.class === "10").length,
      sampleHref: "/question-papers/class-10/science",
      highlight: "Matric & Boards",
      subjectLinks: [
        { name: "Science", href: "/question-papers/class-10/science" },
        { name: "Maths", href: "/question-papers/class-10/maths" },
        { name: "Hindi (A & B)", href: "/question-papers/class-10/hindi" },
        { name: "Sanskrit", href: "/question-papers/class-10/sanskrit" },
        { name: "Urdu", href: "/question-papers/class-10/urdu" },
        { name: "Telugu", href: "/question-papers/class-10/telugu" },
        { name: "SA1 Papers", href: "/question-papers/class-10/sa1-papers" },
        { name: "UP Board 10th", href: "/board/up-board/class-10" },
      ],
    },
    {
      grade: "Class 11 & 12",
      count: papers.filter((p) => p.class.includes("12") || p.class.includes("HS")).length + 2,
      sampleHref: "/question-papers/hs-papers",
      highlight: "Senior Secondary",
      subjectLinks: [
        { name: "HS Papers", href: "/question-papers/hs-papers" },
        { name: "HP Board +1", href: "/board/hp-board/class-11" },
        { name: "HBSE 12th", href: "/board/hbse" },
        { name: "BSEB 12th", href: "/board/bihar-board" },
      ],
    },
  ];

  // Schema.org WebSite, SearchAction, Organization & BreadcrumbList structured data
  const homeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: `${SITE_CONFIG.url}/`,
        name: SITE_CONFIG.name,
        alternateName: ["Question Bodh", "QuestionBodh Hub"],
        description: SITE_CONFIG.description,
        inLanguage: "en",
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_CONFIG.url}/#organization`,
          name: SITE_CONFIG.name,
          url: `${SITE_CONFIG.url}/`,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
          },
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_CONFIG.url}/?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.name,
        url: `${SITE_CONFIG.url}/`,
        logo: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
        sameAs: [
          SITE_CONFIG.links.twitter,
          SITE_CONFIG.links.github,
        ],
      },
    ],
  };

  return (
    <>
      {/* Schema.org WebSite & Organization structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />

      {/* 1. Hero Section with Live Search Filter */}
      <section
        id="search-section"
        className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16 lg:py-24"
      >
        {/* Subtle Radial Gradient Surface */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(20, 41, 82, 0.65) 0%, rgba(7, 14, 31, 0.96) 75%, #070E1F 100%)",
          }}
          aria-hidden="true"
        />

        {/* Subtle CSS Dot Grid Pattern */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgba(232,168,23,0.12)_1px,transparent_1px)] [background-size:28px_28px]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          {/* Hero Branding Emblem (WebP, Priority LCP) */}
          <div className="relative mb-4">
            <Image
              src="/sociobodh-logo.webp"
              alt="QuestionBodh Portal"
              width={60}
              height={60}
              priority
              fetchPriority="high"
              sizes="(max-width: 640px) 48px, 60px"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl shadow-xl border border-brand-gold/30 object-contain bg-brand-navy-light/90 p-2 ring-2 ring-brand-gold/15"
            />
          </div>

          {/* Eyebrow Launch Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-brand-navy-light/90 text-brand-gold border border-border-subtle shadow-sm mb-6 select-none">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>Over 55+ Verified Paper Repositories Live</span>
          </div>

          {/* Main H1 Title */}
          <h1 className="font-outfit text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-white leading-[1.15] max-w-4xl">
            Find Any{" "}
            <span className="text-brand-gold drop-shadow-[0_0_24px_rgba(232,168,23,0.25)]">
              Question Paper
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto">
            Your verified one-stop hub for previous year questions, model blueprints,
            and answer keys across classes, state boards, and competitive exams.
          </p>

          {/* Interactive Search Bar */}
          <div className="relative mt-8 sm:mt-10 w-full max-w-xl mx-auto">
            <div className="relative flex items-center rounded-full bg-bg-card/90 border border-border-default hover:border-border-strong focus-within:border-brand-gold focus-within:ring-4 focus-within:ring-brand-gold/15 shadow-lg transition-all duration-normal px-4 py-2 sm:py-2.5 gap-3">
              <Search
                className="w-5 h-5 text-text-muted transition-colors duration-fast shrink-0 ml-1"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                placeholder="Search by class, subject, board, or exam..."
                className="w-full bg-transparent text-sm sm:text-base text-text-primary placeholder:text-text-muted focus:outline-none"
                aria-label="Search question papers by class, subject, or exam"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-xs text-text-muted hover:text-text-primary px-2"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Instant Filter Results Dropdown */}
            {showSearchResults && searchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl bg-brand-navy-light/95 backdrop-blur-xl border border-border-subtle shadow-2xl z-50 text-left space-y-1 ring-1 ring-white/10 max-h-80 overflow-y-auto">
                {searchResults.length > 0 ? (
                  searchResults.map((res) => (
                    <Link
                      key={res.href}
                      href={res.href}
                      onClick={() => setShowSearchResults(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-bg-card text-left transition-colors group"
                    >
                      <div className="pr-3">
                        <p className="text-sm font-semibold text-text-primary group-hover:text-brand-gold transition-colors line-clamp-1">
                          {res.title}
                        </p>
                        <span className="text-xs text-text-muted">
                          {res.category}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-gold/15 text-brand-gold border border-brand-gold/30 shrink-0">
                        {res.type}
                      </span>
                    </Link>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-text-muted">
                    No exact match for "{searchQuery}". Browse sections below.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Trending Links for High-Priority Internal Linking */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-text-muted font-medium">Quick Access:</span>
            <Link
              href="/board/bihar-board"
              className="px-3 py-1 rounded-full bg-brand-navy-light/80 border border-border-subtle text-text-secondary hover:text-brand-gold hover:border-brand-gold/40 transition-colors"
            >
              Bihar Board Objective
            </Link>
            <Link
              href="/question-papers/class-9/bengali"
              className="px-3 py-1 rounded-full bg-brand-navy-light/80 border border-border-subtle text-text-secondary hover:text-brand-gold hover:border-brand-gold/40 transition-colors"
            >
              Class 9 Bengali
            </Link>
            <Link
              href="/gk/hindi"
              className="px-3 py-1 rounded-full bg-brand-navy-light/80 border border-border-subtle text-text-secondary hover:text-brand-gold hover:border-brand-gold/40 transition-colors"
            >
              हिन्दी सामान्य ज्ञान
            </Link>
            <Link
              href="/board/up-board/class-10"
              className="px-3 py-1 rounded-full bg-brand-navy-light/80 border border-border-subtle text-text-secondary hover:text-brand-gold hover:border-brand-gold/40 transition-colors"
            >
              UP Board 10th
            </Link>
            <Link
              href="/poems/unseen-poems-hindi"
              className="px-3 py-1 rounded-full bg-brand-navy-light/80 border border-border-subtle text-text-secondary hover:text-brand-gold hover:border-brand-gold/40 transition-colors"
            >
              अपठित काव्यांश
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-text-muted">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" />
              <span>55+ Active Subjects & Papers</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" />
              <span>6 Major State Boards</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" />
              <span>12 National Competitive Exams</span>
            </span>
          </div>
        </div>
      </section>

      {/* Below Header Ad Banner (Commented until AdSense approval) */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <AdPlaceholder position="below-header" />
      </div> */}

      {/* 2. Popular Papers Section (Top 6 by Search Volume) */}
      <section
        aria-labelledby="popular-papers-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-border-subtle pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-gold block mb-1 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" /> High Demand Material
            </span>
            <h2
              id="popular-papers-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight"
            >
              Popular Question Papers
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            The most searched examination papers and model test sets accessed by students this season.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularPapers.map((paper) => {
            const Icon = getPaperIcon(paper);
            const volumeFormatted = paper.totalCombinedVolume
              ? paper.totalCombinedVolume >= 1000000
                ? `${(paper.totalCombinedVolume / 1000000).toFixed(2)}M Searches`
                : `${(paper.totalCombinedVolume / 1000).toFixed(0)}K Searches`
              : "High Volume";

            return (
              <Card
                key={paper.id}
                title={paper.title}
                description={paper.description}
                href={getPaperPath(paper)}
                icon={Icon}
                badge={paper.hasPdf ? "PDF Available" : volumeFormatted}
              >
                <div className="flex items-center justify-between pt-2 border-t border-border-subtle/60 text-xs text-text-muted mt-2">
                  <span className="text-brand-gold font-medium">Class {paper.class}</span>
                  <span>{paper.subject}</span>
                  <span className="group-hover:translate-x-1 group-hover:text-brand-gold transition-all text-text-primary font-medium flex items-center gap-1">
                    Read Paper <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3. Browse by Class (With Real Working Links) */}
      <section
        aria-labelledby="browse-classes-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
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
            Select your standard to access verified previous examination papers, terminal assessments, and solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {classBreakdown.map((item) => (
            <div
              key={item.grade}
              className="p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold/60 hover:shadow-glow transition-all duration-normal flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy-light/80 border border-border-subtle flex items-center justify-center text-brand-gold">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-gold/15 text-brand-gold border border-brand-gold/30">
                    {item.highlight}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-text-primary">
                  {item.grade}
                </h3>
                
                {/* Clickable Subject Link Pills for Crawler Discovery */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.subjectLinks.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="text-xs px-2.5 py-1 rounded-lg bg-brand-navy-light/70 border border-border-subtle text-text-secondary hover:text-brand-gold hover:border-brand-gold/50 transition-colors"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between text-xs">
                <span className="text-text-secondary font-medium">
                  {item.count}+ Verified Papers
                </span>
                <Link
                  href={item.sampleHref}
                  className="inline-flex items-center gap-1 text-brand-gold font-semibold hover:translate-x-1 transition-transform"
                >
                  View All <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Browse by Board (Bihar, UP, HP, HBSE, Madhyamik, Odisha) */}
      <section
        aria-labelledby="browse-board-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-border-subtle pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-gold block mb-1">
              State Examining Authorities
            </span>
            <h2
              id="browse-board-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight"
            >
              Browse by State Board
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Official question papers, OMR objective solutions, and blueprints from state education councils.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {boardPapers.map((board) => (
            <Card
              key={board.id}
              title={board.title}
              description={board.description}
              href={board.fullPath}
              icon={Building2}
              badge={board.state}
            >
              <div className="flex items-center justify-between pt-3 border-t border-border-subtle text-xs text-text-muted mt-2">
                <span className="text-text-primary font-medium">{board.class}</span>
                <span className="text-brand-gold font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  View Board Paper <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 5. GK & Interactive Quizzes (Engagement Engine) */}
      <section
        aria-labelledby="gk-quiz-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-border-subtle pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-gold block mb-1">
              Live Engagement Engine
            </span>
            <h2
              id="gk-quiz-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight"
            >
              General Knowledge & Interactive Quizzes
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Test your knowledge with 10-question practice quizzes in English and Hindi with instant scores.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* English GK Card */}
          <Link
            href="/gk/english"
            className="group relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-bg-card to-brand-navy-light/40 border border-border-subtle hover:border-brand-gold hover:shadow-glow transition-all duration-normal"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-brand-gold">
                <Brain className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-gold text-brand-navy font-mono">
                Interactive Quiz
              </span>
            </div>

            <h3 className="font-heading text-2xl font-bold text-text-primary group-hover:text-brand-gold transition-colors">
              GK Questions & Quiz (English)
            </h3>
            <p className="text-sm text-text-secondary mt-2 leading-relaxed">
              History, Geography, Science, and Current Affairs. Real-time scoring, answer explanations, and WhatsApp share.
            </p>

            <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between text-xs">
              <span className="text-text-muted">30+ Verified MCQs Available</span>
              <span className="text-brand-gold font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Start Live Quiz <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Hindi GK Card */}
          <Link
            href="/gk/hindi"
            className="group relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-bg-card to-brand-navy-light/40 border border-border-subtle hover:border-brand-gold hover:shadow-glow transition-all duration-normal"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center text-brand-gold">
                <Zap className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-gold text-brand-navy font-mono">
                हिन्दी क्विज
              </span>
            </div>

            <h3 className="font-heading text-2xl font-bold text-text-primary group-hover:text-brand-gold transition-colors">
              सामान्य ज्ञान प्रश्नोत्तरी (हिन्दी)
            </h3>
            <p className="text-sm text-text-secondary mt-2 leading-relaxed">
              भारतीय इतिहास, भूगोल, सामान्य विज्ञान के महत्वपूर्ण वस्तुनिष्ठ प्रश्न और व्याख्या सहित उत्तर।
            </p>

            <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between text-xs">
              <span className="text-text-muted">10 प्रश्नों का मॉक टेस्ट</span>
              <span className="text-brand-gold font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                क्विज शुरू करें <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. Chapter Q&A & Literature Section */}
      <section
        aria-labelledby="chapter-qa-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-border-subtle pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-gold block mb-1">
              Literature & Comprehension
            </span>
            <h2
              id="chapter-qa-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight"
            >
              Chapter-Wise Questions & Answers
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Complete chapter guides, character analyses, and textbook question-answers across prose and poetry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((ch) => (
            <Card
              key={ch.id}
              title={ch.title}
              description={ch.description}
              href={`/chapter-questions/${ch.slug}`}
              icon={BookOpen}
              badge={ch.subject}
            >
              <div className="flex items-center justify-between pt-3 border-t border-border-subtle text-xs text-text-muted mt-2">
                <span>By {ch.author}</span>
                <span className="text-brand-gold font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read Q&A <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Card>
          ))}
          {/* Include Special Hindi Poem Page */}
          <Card
            title="Unseen Poem in Hindi (अपठित काव्यांश)"
            description="Practice unseen poems with questions and answers for school exams. Solved Hindi comprehension passages and marking rubrics."
            href="/poems/unseen-poems-hindi"
            icon={FileText}
            badge="958K Searches"
          >
            <div className="flex items-center justify-between pt-3 border-t border-border-subtle text-xs text-text-muted mt-2">
              <span>Hindi Comprehension</span>
              <span className="text-brand-gold font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Poem Guide <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </Card>
        </div>
      </section>

      {/* 7. University Section */}
      <section
        aria-labelledby="universities-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-border-subtle pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-gold block mb-1">
              Higher Education & Degrees
            </span>
            <h2
              id="universities-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight"
            >
              University Question Papers
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Undergraduate and postgraduate semester examination papers under CBCS curricula.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((univ) => (
            <Card
              key={univ.id}
              title={univ.name}
              description={univ.description}
              href={`/university/${univ.slug}`}
              icon={GraduationCap}
              badge={univ.location.state}
            >
              <div className="flex items-center justify-between pt-3 border-t border-border-subtle text-xs text-text-muted mt-2">
                <span>{univ.universityType}</span>
                <span className="text-brand-gold font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Access Papers <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 8. Comprehensive Academic Directory & Deep Link Index (SEO Crawl Engine) */}
      <section
        aria-labelledby="academic-directory-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-t border-border-subtle"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 border-b border-border-subtle pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-gold block mb-1">
              Complete Curriculum Index
            </span>
            <h2
              id="academic-directory-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight"
            >
              Academic Directory & Subject Index
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Direct access to all verified question paper repositories, state boards, entrance tests, and study guides.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          {/* Column 1: School Classes */}
          <div className="space-y-3 p-5 rounded-2xl bg-bg-card border border-border-subtle">
            <h3 className="font-heading font-bold text-base text-brand-gold flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> School Papers (6–10)
            </h3>
            <ul className="space-y-2 text-xs text-text-secondary" role="list">
              <li>
                <Link href="/question-papers/class-9/bengali" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • Class 9 Bengali Paper
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-9/english" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 9 English Paper
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-9/maths" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 9 Mathematics Paper
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-8/biology" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • Class 8 Biology Paper (PDF)
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-8/social" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 8 Social Science Paper
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-8/maths" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 8 Mathematics Paper
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-8/physics" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 8 Physics Paper
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-8/hindi" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 8 Hindi Paper
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-7/hindi" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 7 Hindi Question Paper
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-7/all-subjects" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 7 All Subjects Annual
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-6/science" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 6 Science Paper (PDF)
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-6/maths" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 6 Maths & Social
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-10/hindi" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 10 Hindi Course A & B (PDF)
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-10/sanskrit" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 10 Sanskrit Core Paper (PDF)
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-10/urdu" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 10 Urdu Course A Paper (PDF)
                </Link>
              </li>
              <li>
                <Link href="/question-papers/class-10/telugu" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Class 10 Telugu Question Paper
                </Link>
              </li>
              <li>
                <Link href="/question-papers/fa-question-papers" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Formative (FA) Assessment Sets
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: State Boards & Senior Secondary */}
          <div className="space-y-3 p-5 rounded-2xl bg-bg-card border border-border-subtle">
            <h3 className="font-heading font-bold text-base text-brand-gold flex items-center gap-2">
              <Building2 className="w-4 h-4" /> State Boards & HS
            </h3>
            <ul className="space-y-2 text-xs text-text-secondary" role="list">
              <li>
                <Link href="/board/bihar-board" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • Bihar Board Objective (BSEB)
                </Link>
              </li>
              <li>
                <Link href="/board/up-board/class-10" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • UP Board Class 10 High School
                </Link>
              </li>
              <li>
                <Link href="/board/madhyamik" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • West Bengal Madhyamik (WBBSE)
                </Link>
              </li>
              <li>
                <Link href="/board/hp-board/class-11" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • HP Board Class 11 Chemistry & Physics
                </Link>
              </li>
              <li>
                <Link href="/board/hbse" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • HBSE Haryana Senior Secondary 12th
                </Link>
              </li>
              <li>
                <Link href="/board/odisha-board/class-10" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • BSE Odisha 10th High School
                </Link>
              </li>
              <li>
                <Link href="/question-papers/hs-papers" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Higher Secondary (HS) Model Papers
                </Link>
              </li>
              <li>
                <Link href="/board" className="hover:text-brand-gold transition-colors block py-0.5 text-brand-gold font-semibold">
                  → View All State Board Portals
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Competitive Exams */}
          <div className="space-y-3 p-5 rounded-2xl bg-bg-card border border-border-subtle">
            <h3 className="font-heading font-bold text-base text-brand-gold flex items-center gap-2">
              <Award className="w-4 h-4" /> Competitive Exams
            </h3>
            <ul className="space-y-2 text-xs text-text-secondary" role="list">
              <li>
                <Link href="/competitive-exams/upsc" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • UPSC Civil Services IAS Exam
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/ctet" className="hover:text-brand-gold transition-colors block py-0.5">
                  • CTET Paper 2 Solved Papers
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/ktet" className="hover:text-brand-gold transition-colors block py-0.5">
                  • KTET Category 3 High School Teacher
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/waec" className="hover:text-brand-gold transition-colors block py-0.5">
                  • WAEC English & WASSCE Questions
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/polytechnic/english" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Polytechnic 1st Year English
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/iit-genius" className="hover:text-brand-gold transition-colors block py-0.5">
                  • IIT Genius Scholarship Test
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/bstc" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Rajasthan BSTC Pre D.El.Ed
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/mppsc" className="hover:text-brand-gold transition-colors block py-0.5">
                  • MPPSC State Service Prelims & CSAT
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/hindustan-olympiad" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Hindustan Olympiad Sample Papers
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/jnv-class-9" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Navodaya JNV Class 9 Lateral Entry
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/police-bharti" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Police Bharti Constable Papers
                </Link>
              </li>
              <li>
                <Link href="/competitive-exams/dakshana" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Dakshana Selection Test (JDST/NDST)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quizzes, Literature & Universities */}
          <div className="space-y-3 p-5 rounded-2xl bg-bg-card border border-border-subtle">
            <h3 className="font-heading font-bold text-base text-brand-gold flex items-center gap-2">
              <Brain className="w-4 h-4" /> Quizzes & Literature
            </h3>
            <ul className="space-y-2 text-xs text-text-secondary" role="list">
              <li>
                <Link href="/gk/hindi" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • सामान्य ज्ञान क्विज हिन्दी (10 MCQs)
                </Link>
              </li>
              <li>
                <Link href="/gk/english" className="hover:text-brand-gold transition-colors block py-0.5">
                  • General Knowledge Quiz English
                </Link>
              </li>
              <li>
                <Link href="/poems/unseen-poems-hindi" className="hover:text-brand-gold transition-colors block py-0.5 font-medium text-text-primary">
                  • Hindi Unseen Poems (अपठित काव्यांश)
                </Link>
              </li>
              <li>
                <Link href="/chapter-questions/vibhu-kaka" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Vibhu Kaka Hindi Chapter Q&A
                </Link>
              </li>
              <li>
                <Link href="/chapter-questions/vinay-ke-pad" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Vinay Ke Pad (Tulsidas) Solutions
                </Link>
              </li>
              <li>
                <Link href="/chapter-questions/binda-hindi" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Binda Hindi Chapter Analysis
                </Link>
              </li>
              <li>
                <Link href="/chapter-questions/baat-athani-ki" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Baat Athani Ki Workbook Solutions
                </Link>
              </li>
              <li>
                <Link href="/chapter-questions/springtime-a-la-carte" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Springtime à la Carte Story Q&A
                </Link>
              </li>
              <li>
                <Link href="/university/tripura-university" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Tripura University Degree Papers
                </Link>
              </li>
              <li>
                <Link href="/university/thiruvalluvar-university" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Thiruvalluvar University Tamil Papers
                </Link>
              </li>
              <li>
                <Link href="/university/amu" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Aligarh Muslim University (AMU)
                </Link>
              </li>
              <li>
                <Link href="/university/lpu" className="hover:text-brand-gold transition-colors block py-0.5">
                  • Lovely Professional University (LPU)
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Honest Bookmark & Study Notice Section */}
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
              📚 Over 55+ Verified Paper Repositories Online
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Save QuestionBodh for immediate access to upcoming board exams, semester tests,
              and competitive entrance question papers. Press{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-bg-body border border-border-subtle text-xs text-brand-gold font-mono">
                Ctrl + D
              </kbd>{" "}
              to bookmark.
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

      {/* Email Collection Form (Homepage P11.2) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <EmailSignup variant="card" />
      </section>

      {/* Before Footer Ad Banner (Commented until AdSense approval) */}
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <AdPlaceholder position="before-footer" />
      </div> */}
    </>
  );
}
