import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  Target,
  Sparkles,
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { getAllExams } from "@/data/exams";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/competitive-exams`;

export const metadata: Metadata = {
  title: "Competitive Exam Question Papers & Solved Keys | QuestionBodh",
  description:
    "Download previous year question papers, model test sets, and verified solutions for national and state competitive exams including UPSC Civil Services, CTET, KTET, MPPSC, Rajasthan BSTC, WAEC English, and Polytechnic entrance.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Competitive Exam Question Papers & Solved Keys | QuestionBodh",
    description:
      "Access previous year solved question papers for UPSC Civil Services, CTET, KTET, MPPSC, Polytechnic, and Talent Search examinations.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Competitive Exam Question Papers & Solved Keys | QuestionBodh",
    description:
      "Access previous year solved question papers for national and state competitive exams.",
  },
};

export default function CompetitiveExamsHubPage() {
  const exams = getAllExams();

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Competitive Exams", href: "/competitive-exams" },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: "Competitive Examination Question Papers & Solutions",
        description:
          "Comprehensive repository of previous year papers, blueprints, and answer keys for recruitment, teaching eligibility, and entrance examinations across India.",
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
        },
        hasPart: exams.map((exam) => ({
          "@type": "LearningResource",
          name: exam.title,
          url: `${SITE_CONFIG.url}${exam.fullPath}`,
          educationalLevel: exam.category,
          assesses: exam.subject,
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
              <span>National & State Competitive Exam Repositories</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-white leading-tight">
              Competitive Exam <span className="text-brand-gold">Question Papers</span> & Answer Keys
            </h1>

            <p className="text-text-secondary text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Ace your upcoming recruitment, eligibility, and entrance tests with authentic past papers, syllabus breakdowns, and verified solutions.
            </p>
          </div>
        </header>

        {/* Exams Grid */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border-subtle">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
                All Competitive Examinations
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-1">
                Browse official papers from UPSC, CTET, KTET, State PSCs, and Olympiads.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-navy-light text-brand-gold border border-border-subtle shrink-0">
              {exams.length} Exam Repositories Live
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exams.map((exam) => (
              <Link
                key={exam.id}
                href={exam.fullPath}
                className="group p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold hover:shadow-glow transition-all duration-normal flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-navy-light/80 border border-border-subtle flex items-center justify-center text-brand-gold group-hover:scale-105 group-hover:border-brand-gold/50 transition-all">
                      <Target className="w-5 h-5" />
                    </div>
                    <Badge variant="info">{exam.category}</Badge>
                  </div>

                  <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary group-hover:text-brand-gold transition-colors leading-snug">
                    {exam.title}
                  </h3>

                  <p className="text-xs text-text-secondary mt-2 line-clamp-2 leading-relaxed">
                    {exam.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-border-subtle/60 space-y-1.5 text-xs text-text-muted">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span className="truncate">{exam.conductingBody}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>Duration: {exam.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between text-xs">
                  <span className="text-brand-gold font-semibold">Study Exam Paper</span>
                  <span className="inline-flex items-center gap-1 text-text-secondary group-hover:text-brand-gold group-hover:translate-x-1 transition-all">
                    Access <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Exam Strategy Section */}
          <section className="mt-16 p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-gold" />
              Strategic Advice for Competitive Exam Aspirants
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-xs sm:text-sm text-text-secondary">
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">1. Negative Marking Accuracy</strong>
                <p>Prioritize accuracy over guesswork. Avoid uncalculated risks in examinations with 0.25 or 0.33 negative marking.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">2. Sectional Timing Strategy</strong>
                <p>Divide your exam duration into strict micro-allocations. Clear low-hanging factual questions in the first 45 minutes.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">3. High-Frequency Topics</strong>
                <p>Analyze the last 5 years&apos; question papers to pinpoint recurring themes and core conceptual domains.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">4. Mock Test Simulation</strong>
                <p>Practice complete question papers using original OMR formats under uninterrupted test hall conditions.</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
