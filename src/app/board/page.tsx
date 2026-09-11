import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Calendar,
  Layers,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { getAllBoardPapers } from "@/data/boards";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/board`;

export const metadata: Metadata = {
  title: "State Board Exam Papers & Model Question Banks | QuestionBodh",
  description:
    "Explore previous year question papers, objective questions, model blueprints, and solutions across major Indian state education boards including BSEB Bihar, UPMSP UP Board, WBBSE Madhyamik, HBSE, HPBOSE, and BSE Odisha.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "State Board Exam Papers & Model Question Banks | QuestionBodh",
    description:
      "Access previous year question papers and verified model solutions across BSEB Bihar, UP Board, WBBSE Madhyamik, HBSE Haryana, HPBOSE, and BSE Odisha.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "State Board Exam Papers & Model Question Banks | QuestionBodh",
    description:
      "Access previous year question papers and verified model solutions across major State Education Boards in India.",
  },
};

export default function BoardHubPage() {
  const boardPapers = getAllBoardPapers();

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Board Exams", href: "/board" },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: "State Board Examination Papers & Model Solutions",
        description:
          "Comprehensive directory of verified question papers, model papers, and objective question banks for Indian state education boards.",
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
        },
        hasPart: boardPapers.map((bp) => ({
          "@type": "LearningResource",
          name: bp.title,
          url: `${SITE_CONFIG.url}${bp.fullPath}`,
          educationalLevel: bp.class,
          assesses: bp.subject,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-bg-body text-text-primary">
        {/* Breadcrumb Navigation Bar */}
        <div className="border-b border-border-subtle bg-bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <Breadcrumb items={breadcrumbItems} />
          </div>
        </div>

        {/* Hero Section */}
        <header className="border-b border-border-subtle bg-radial from-brand-navy-light/50 via-bg-body to-bg-body py-10 sm:py-16 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-brand-gold/10 text-brand-gold border border-brand-gold/30">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Verified State Curriculum Repositories</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-white leading-tight">
              State Board <span className="text-brand-gold">Question Papers</span> & Model Solutions
            </h1>

            <p className="text-text-secondary text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Prepare with authentic previous year papers, marking blueprints, and chapter-wise objective practice sets curated across major State Education Boards in India.
            </p>
          </div>
        </header>

        {/* Board Papers Directory Grid */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border-subtle">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
                Active State Boards & Exam Papers
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-1">
                Select your board to access verified questions, OMR practice sets, and solutions.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-navy-light text-brand-gold border border-border-subtle shrink-0">
              {boardPapers.length} Boards Live
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boardPapers.map((paper) => (
              <Link
                key={paper.id}
                href={paper.fullPath}
                className="group p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold hover:shadow-glow transition-all duration-normal flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-navy-light/80 border border-border-subtle flex items-center justify-center text-brand-gold group-hover:scale-105 group-hover:border-brand-gold/50 transition-all">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <Badge variant="warning">{paper.state}</Badge>
                  </div>

                  <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary group-hover:text-brand-gold transition-colors leading-snug">
                    {paper.title}
                  </h3>

                  <p className="text-xs text-text-secondary mt-2 line-clamp-2 leading-relaxed">
                    {paper.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-border-subtle/60 space-y-1.5 text-xs text-text-muted">
                    <div className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>Class: {paper.class}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>Years: {paper.years.join(", ")}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between text-xs">
                  <span className="text-brand-gold font-semibold">View Papers & Key</span>
                  <span className="inline-flex items-center gap-1 text-text-secondary group-hover:text-brand-gold group-hover:translate-x-1 transition-all">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Strategic Study Guide Section */}
          <section className="mt-16 p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-gold" />
              How to Prepare for State Board Examinations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-xs sm:text-sm text-text-secondary">
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">1. Master OMR Objectives</strong>
                <p>Multiple choice questions carry up to 50% weightage in boards like BSEB. Regular practice ensures guaranteed scoring.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">2. Follow Marking Schemes</strong>
                <p>Present answers in clear bulleted steps with labeled diagrams to capture full step-marking points.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">3. Timed Practice</strong>
                <p>Solve previous 3 to 5 years&apos; question papers within a strict 3-hour timer to master time distribution.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">4. Official Blueprints</strong>
                <p>Focus revision on high-weightage chapters specified in the prescribed state syllabus textbooks.</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
