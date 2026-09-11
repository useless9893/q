import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  User,
  GraduationCap,
  FileCheck,
  Languages,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { getAllChapters } from "@/data/chapters";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/chapter-questions`;

export const metadata: Metadata = {
  title: "Literature Chapter Questions & Answers | Workbook Solutions | QuestionBodh",
  description:
    "Comprehensive textbook chapter questions, workbook answers, character sketches, and summaries for Hindi and English literature including Suvira Story, Vibhu Kaka, Vinay Ke Pad, Binda, Baat Athani Ki, and Springtime à la Carte.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Literature Chapter Questions & Answers | Workbook Solutions | QuestionBodh",
    description:
      "Find textbook solutions, extracts, and character sketches for high-frequency school literature chapters.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Literature Chapter Questions & Answers | Workbook Solutions | QuestionBodh",
    description:
      "Find textbook solutions, extracts, and character sketches for high-frequency school literature chapters.",
  },
};

export default function ChapterQuestionsHubPage() {
  const chapters = getAllChapters();

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Chapter Q&A", href: "/chapter-questions" },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: "Literature Chapter Questions, Answers & Workbook Solutions",
        description:
          "Curated collection of solved questions, extracts, character sketches, and summaries for textbook literature lessons across CBSE, ICSE, and State Boards.",
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
        },
        hasPart: chapters.map((c) => ({
          "@type": "LearningResource",
          name: c.title,
          url: `${SITE_CONFIG.url}/chapter-questions/${c.slug}`,
          educationalLevel: c.class,
          assesses: c.subject,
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
              <span>School Literature & Language Workbook Hub</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-white leading-tight">
              Chapter <span className="text-brand-gold">Questions & Answers</span> | Textbook Solutions
            </h1>

            <p className="text-text-secondary text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Master your literature syllabus with verified chapter questions, reference to context extracts, character analyses, and comprehensive workbook answers.
            </p>
          </div>
        </header>

        {/* Chapters Grid */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border-subtle">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
                Featured Chapters & Literature Lessons
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-1">
                Explore in-depth answers, character analysis, and textual questions.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-navy-light text-brand-gold border border-border-subtle shrink-0">
              {chapters.length} Lessons Live
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapters.map((chapter) => (
              <Link
                key={chapter.id}
                href={`/chapter-questions/${chapter.slug}`}
                className="group p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold hover:shadow-glow transition-all duration-normal flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-navy-light/80 border border-border-subtle flex items-center justify-center text-brand-gold group-hover:scale-105 group-hover:border-brand-gold/50 transition-all">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <Badge variant="warning">{chapter.genre}</Badge>
                  </div>

                  <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary group-hover:text-brand-gold transition-colors leading-snug">
                    {chapter.chapterName}
                  </h3>

                  <p className="text-xs text-text-secondary mt-2 line-clamp-2 leading-relaxed">
                    {chapter.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-border-subtle/60 space-y-1.5 text-xs text-text-muted">
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>Author: {chapter.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>{chapter.subject} • Class {chapter.class} ({chapter.board})</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between text-xs">
                  <span className="text-brand-gold font-semibold">Read Q&A & Summary</span>
                  <span className="inline-flex items-center gap-1 text-text-secondary group-hover:text-brand-gold group-hover:translate-x-1 transition-all">
                    Study <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}

            {/* Special Card for Unseen Poems */}
            <Link
              href="/poems/unseen-poems-hindi"
              className="group p-6 rounded-2xl bg-bg-card border border-brand-gold/30 hover:border-brand-gold hover:shadow-glow transition-all duration-normal flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/15 border border-brand-gold/40 flex items-center justify-center text-brand-gold group-hover:scale-105 transition-all">
                    <Languages className="w-5 h-5" />
                  </div>
                  <Badge variant="success">958K Searches</Badge>
                </div>

                <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary group-hover:text-brand-gold transition-colors leading-snug">
                  Hindi Unseen Poems (अपठित काव्यांश)
                </h3>

                <p className="text-xs text-text-secondary mt-2 line-clamp-2 leading-relaxed">
                  Practice unseen poems in Hindi with solved questions, multiple choice answers, and central idea explanations for school examinations.
                </p>

                <div className="mt-4 pt-3 border-t border-border-subtle/60 space-y-1.5 text-xs text-text-muted">
                  <div className="flex items-center gap-2">
                    <FileCheck className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                    <span>Language: Hindi (काव्य साहित्य)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                    <span>Classes 6, 7, 8, 9, 10 & Board Prep</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between text-xs">
                <span className="text-brand-gold font-semibold">Solve Unseen Poems</span>
                <span className="inline-flex items-center gap-1 text-text-secondary group-hover:text-brand-gold group-hover:translate-x-1 transition-all">
                  Practice <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </div>

          {/* Literature Study Framework */}
          <section className="mt-16 p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-gold" />
              Four Pillars of Literature Exam Preparation
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-xs sm:text-sm text-text-secondary">
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">1. Context Extracts (RTC)</strong>
                <p>Pinpoint speaker, listener, and situational cues before answering line-by-line questions.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">2. Character Insights</strong>
                <p>Use behavioral examples, dialogue quotes, and motivations instead of broad generalizations.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">3. Literary Devices</strong>
                <p>Highlight metaphors, irony, imagery, and poetic devices to impress the examination evaluators.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">4. Analytical Writing</strong>
                <p>Explain the author&apos;s thematic message rather than merely retelling the chronological plot.</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
