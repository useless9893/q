import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Calculator,
  Microscope,
  Globe,
  FileText,
  LucideProps,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { getAllPapers, getPaperPath, Paper } from "@/data/papers";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/question-papers`;

type IconComponent = React.ComponentType<LucideProps>;

function getPaperIcon(paper: Paper): IconComponent {
  const combined = `${paper.subject} ${paper.title}`.toLowerCase();
  if (combined.includes("math")) return Calculator;
  if (combined.includes("bio") || combined.includes("chem") || combined.includes("science")) return Microscope;
  if (combined.includes("social") || combined.includes("geography") || combined.includes("history")) return Globe;
  if (combined.includes("poem") || combined.includes("hindi") || combined.includes("bengali") || combined.includes("english") || combined.includes("sanskrit") || combined.includes("urdu") || combined.includes("telugu")) return BookOpen;
  return FileText;
}

export const metadata: Metadata = {
  title: "School Question Papers (Classes 6 to 12) | SA1, SA2 & Model Papers | QuestionBodh",
  description:
    "Explore previous year question papers, summative assessments (SA1, SA2), formative tests, and model solutions across Classes 6, 7, 8, 9, 10, and Senior Secondary (11-12) for CBSE, State Boards, and ICSE.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "School Question Papers (Classes 6 to 12) | SA1, SA2 & Model Papers | QuestionBodh",
    description:
      "Access verified school exam papers, annual test sets, and blueprint solutions for classes 6 through 12.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "School Question Papers (Classes 6 to 12) | QuestionBodh",
    description:
      "Access verified school exam papers and blueprint solutions for classes 6 through 12.",
  },
};

export default function QuestionPapersHubPage() {
  const papers = getAllPapers();

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Question Papers", href: "/question-papers" },
  ];

  // Group papers by class
  const classGroups = ["6", "7", "8", "9", "10", "11", "12"];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: "School Question Papers & Practice Repositories (Classes 6-12)",
        description:
          "Comprehensive directory of verified school question papers, terminal assessments, and blueprints for classes 6 through 12.",
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
        },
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
              <span>Classes 6 to 12 Academic Repositories</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-white leading-tight">
              School <span className="text-brand-gold">Question Papers</span> & Model Assessments
            </h1>

            <p className="text-text-secondary text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Find verified previous year question papers for SA1, SA2, FA, and Annual examinations across all major subjects from Class 6 through 12.
            </p>
          </div>
        </header>

        {/* Question Papers Directory */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border-subtle">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
                All Available School Question Papers
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-1">
                Organized by class, subject curriculum, and examination period.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-navy-light text-brand-gold border border-border-subtle shrink-0">
              {papers.length} Papers Live
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {papers.map((paper) => {
              const IconComp = getPaperIcon(paper);
              const path = getPaperPath(paper);

              return (
                <Link
                  key={paper.id}
                  href={path}
                  className="group p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold hover:shadow-glow transition-all duration-normal flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-brand-navy-light/80 border border-border-subtle flex items-center justify-center text-brand-gold group-hover:scale-105 group-hover:border-brand-gold/50 transition-all">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <Badge variant="info">Class {paper.class}</Badge>
                    </div>

                    <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary group-hover:text-brand-gold transition-colors leading-snug">
                      {paper.title}
                    </h3>

                    <p className="text-xs text-text-secondary mt-2 line-clamp-2 leading-relaxed">
                      {paper.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-border-subtle/60 space-y-1.5 text-xs text-text-muted">
                      <div className="flex items-center justify-between">
                        <span>Subject: <strong className="text-text-primary">{paper.subject}</strong></span>
                        <span>Board: {paper.board}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span>Years: {paper.years.join(", ")}</span>
                        <span className="text-brand-gold font-medium">{paper.examTypes.join(" • ")}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between text-xs">
                    <span className="text-brand-gold font-semibold">Study Paper</span>
                    <span className="inline-flex items-center gap-1 text-text-secondary group-hover:text-brand-gold group-hover:translate-x-1 transition-all">
                      Access <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Educational Guidance Section */}
          <section className="mt-16 p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-brand-gold" />
              Effective Study Routine for Summative (SA) and Annual Exams
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-xs sm:text-sm text-text-secondary">
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">1. Syllabus Chunking</strong>
                <p>Break each subject textbook into weekly targets. Prioritize high-weightage chapters first.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">2. Chapter-End Exercises</strong>
                <p>Solve all textbook back exercises before testing yourself on full multi-unit question papers.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">3. Timed Mock Sessions</strong>
                <p>Simulate exam conditions with past SA1 and SA2 question papers to refine your pacing.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">4. Error Revision Notebook</strong>
                <p>Maintain a personal formula and error log to revisit challenging concepts before exam day.</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
