import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Award,
  Bookmark,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck,
  FileText,
  GraduationCap,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Download,
  Eye,
  FileDown,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { ShareButton } from "@/components/ui/ShareButton";
import { AdPlaceholder } from "@/components/monetization/AdPlaceholder";
import { EmailSignup } from "@/components/monetization/EmailSignup";
import { SITE_CONFIG } from "@/lib/constants";
import { getBoardPaperBySlug, getAllBoardPapers } from "@/data/boards";
import { PAPERS, getPaperPath } from "@/data/papers";

interface PageProps {
  params: Promise<{
    slug: string[];
  }>;
}

/**
 * Pre-renders all board-specific exam pages statically at build time.
 */
export async function generateStaticParams() {
  const boardPapers = getAllBoardPapers();
  return boardPapers.map((paper) => ({
    slug: paper.slug,
  }));
}

/**
 * Generates dynamic SEO metadata with primary & secondary keywords and OpenGraph tags.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const paper = getBoardPaperBySlug(slug);

  if (!paper) {
    return {
      title: "Board Exam Paper Not Found",
      description: "The requested board question paper could not be found on QuestionBodh.",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}${paper.fullPath}`;
  const ogImageUrl = `${SITE_CONFIG.url}/api/og?title=${encodeURIComponent(paper.title)}&category=${encodeURIComponent(`${paper.boardName} Exam Papers`)}&grade=${encodeURIComponent(`Class ${paper.class}`)}&board=${encodeURIComponent(paper.state)}&description=${encodeURIComponent(paper.description)}`;

  return {
    title: `${paper.title} | Previous Year Papers & Model Solutions`,
    description: paper.description,
    keywords: paper.keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${paper.title} | QuestionBodh`,
      description: paper.description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_US",
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: paper.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${paper.title} | QuestionBodh`,
      description: paper.description,
      images: [ogImageUrl],
    },
  };
}

export default async function BoardPaperDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const boardPaper = getBoardPaperBySlug(slug);

  if (!boardPaper) {
    notFound();
  }

  const pageUrl = `${SITE_CONFIG.url}${boardPaper.fullPath}`;

  // Find related question papers
  const relatedPapers = boardPaper.relatedPaperIds
    .map((id) => PAPERS.find((p) => p.id === id))
    .filter((p): p is (typeof PAPERS)[0] => Boolean(p));

  // Schema.org WebPage & FAQPage JSON-LD
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: boardPaper.title,
        description: boardPaper.description,
        inLanguage: boardPaper.language,
        about: {
          "@type": "EducationalOccupationalCredential",
          name: boardPaper.boardName,
          educationalLevel: boardPaper.class,
          recognizedBy: {
            "@type": "Organization",
            name: boardPaper.boardName,
          },
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: boardPaper.title,
        description: boardPaper.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        inLanguage: boardPaper.language,
        datePublished: "2024-01-15T08:00:00+05:30",
        dateModified: "2025-02-01T08:00:00+05:30",
        author: {
          "@type": "Person",
          name: "Mohd Aftab",
          jobTitle: "Founder & Lead Academic Curator",
          url: `${SITE_CONFIG.url}/about`,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
          },
        },
        image: `${SITE_CONFIG.url}/questionbodh-og.webp`,
        about: {
          "@type": "Thing",
          name: boardPaper.boardName,
        },
        educationalLevel: boardPaper.class,
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: boardPaper.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Board Exams", href: "/board" },
    { label: boardPaper.title, href: boardPaper.fullPath },
  ];

  const preparationStrategies = [
    "Carefully solve past 3 to 5 years' board question papers under strict 3-hour exam hall timings to build stamina.",
    "Master the OMR objective section first: accuracy in multiple choice questions ensures a reliable scoring foundation.",
    "Memorize standard definitions, chemical equations, mathematical derivations, and labeled diagrams from prescribed state textbooks.",
    "Follow official board marking schemes: present answers in clear numbered points with underlined keywords to maximize partial credit.",
  ];

  return (
    <>
      {/* Schema.org Structured Data */}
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

        {/* Header / Title Section */}
        <header className="border-b border-border-subtle bg-radial from-brand-navy-light/40 via-bg-body to-bg-body py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-gold/10 text-brand-gold border border-brand-gold/30">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{boardPaper.state} • Official Board Blueprint</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              {boardPaper.title}
            </h1>

            <p className="text-text-secondary text-sm sm:text-base max-w-3xl leading-relaxed">
              {boardPaper.description}
            </p>

            {/* Meta Info Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Badge variant="default">Board: {boardPaper.boardName}</Badge>
              <Badge variant="info">Class: {boardPaper.class}</Badge>
              <Badge variant="warning">Subject: {boardPaper.subject}</Badge>
              <Badge variant="success">Medium: {boardPaper.language}</Badge>
              <span className="text-xs text-text-muted px-2.5 py-0.5 rounded-full border border-border-subtle bg-bg-card/60">
                Years: {boardPaper.years.join(", ")}
              </span>
            </div>

            {/* Direct Download Hero Action Bar */}
            {boardPaper.downloads && boardPaper.downloads.length > 0 && (
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <a
                  href="#download-papers"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gold text-brand-navy-dark font-semibold text-sm shadow-md hover:brightness-110 active:scale-[0.98] transition-all"
                >
                  <FileDown className="w-4 h-4" />
                  Download Verified Question Paper ({boardPaper.downloads.length} Set{boardPaper.downloads.length > 1 ? "s" : ""} Available)
                </a>
                <span className="text-xs text-text-secondary flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Free PDF • Instant Download • No Sign-up
                </span>
              </div>
            )}
          </div>
        </header>

        {/* Below Header Ad (Commented until AdSense approval) */}
        {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <AdPlaceholder position="below-header" />
        </div> */}

        {/* Main Content Area (Two-column layout on desktop) */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column (Main, 70% / 8 of 12 cols) */}
            <div className="lg:col-span-8 space-y-8">
              {/* Paper Content Area: Active Download Section OR Coming Soon State */}
              {boardPaper.downloads && boardPaper.downloads.length > 0 ? (
                <section
                  id="download-papers"
                  aria-labelledby="board-content-heading"
                  className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-brand-navy-light/40 to-bg-card border border-brand-gold/30 shadow-md space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-subtle/80 pb-5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-brand-gold/20 border border-brand-gold/40 flex items-center justify-center shrink-0">
                        <FileCheck className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            Verified Download Ready
                          </span>
                          <span className="text-xs text-text-muted">
                            {boardPaper.downloads.length} Paper{boardPaper.downloads.length > 1 ? "s" : ""} Available
                          </span>
                        </div>
                        <h2
                          id="board-content-heading"
                          className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
                        >
                          Official & Model Board Question Papers (PDF)
                        </h2>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-text-secondary leading-relaxed">
                    Download verified previous year and government model question papers for {boardPaper.title}.
                    Includes standard sectional divisions, marking criteria, and practice question sets.
                  </p>

                  <div className="space-y-4">
                    {boardPaper.downloads.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-5 sm:p-6 rounded-xl bg-bg-card border border-border-subtle hover:border-brand-gold/50 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-5"
                      >
                        <div className="space-y-2 max-w-xl">
                          <div className="flex flex-wrap items-center gap-2">
                            {item.pattern && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-brand-navy-light text-brand-gold border border-brand-gold/20">
                                {item.pattern}
                              </span>
                            )}
                            {item.examType && (
                              <span className="text-[11px] text-text-muted">
                                {item.examType}
                              </span>
                            )}
                          </div>
                          <h3 className="font-heading text-base sm:text-lg font-semibold text-text-primary">
                            {item.title}
                          </h3>
                          {item.description && (
                            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                              {item.description}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted pt-1">
                            <span>Format: <strong className="text-text-primary">PDF</strong></span>
                            <span>Size: <strong className="text-text-primary">{item.size}</strong></span>
                            {item.marks && <span>Max Marks: <strong className="text-text-primary">{item.marks}</strong></span>}
                            {item.time && <span>Time: <strong className="text-text-primary">{item.time}</strong></span>}
                          </div>
                        </div>

                        <div className="flex sm:flex-row md:flex-col lg:flex-row items-center gap-2.5 shrink-0">
                          <a
                            href={item.url}
                            download={item.filename}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-gold text-brand-navy-dark font-semibold text-sm hover:brightness-110 active:scale-[0.98] transition-all shadow-sm"
                          >
                            <Download className="w-4 h-4" />
                            <span>Download PDF</span>
                          </a>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-border-subtle bg-bg-card/70 hover:border-brand-gold/50 text-text-primary text-sm font-medium transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            <span>View Online</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* In-Browser PDF Interactive Preview */}
                  <div className="mt-8 pt-6 border-t border-border-subtle space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-brand-gold" />
                        <h3 className="font-heading text-base font-semibold text-text-primary">
                          Preview Question Paper Online
                        </h3>
                      </div>
                      <a
                        href={boardPaper.downloads[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-brand-gold hover:underline font-medium"
                      >
                        Open Fullscreen ↗
                      </a>
                    </div>
                    <div className="w-full rounded-xl overflow-hidden border border-border-subtle bg-bg-card/90 shadow-inner">
                      <iframe
                        src={`${boardPaper.downloads[0].url}#toolbar=0`}
                        title={boardPaper.downloads[0].title}
                        className="w-full h-[550px] sm:h-[650px] border-none"
                      />
                    </div>
                  </div>
                </section>
              ) : (
                <section
                  aria-labelledby="board-content-heading"
                  className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center shrink-0">
                      <FileCheck className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                    </div>
                    <div>
                      <h2
                        id="board-content-heading"
                        className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
                      >
                        Question Paper & Objective Key are being prepared
                      </h2>
                      <p className="text-text-secondary text-sm sm:text-base mt-1.5 leading-relaxed">
                        Our board examination faculty panel is digitizing the verified past papers,
                        OMR objective question solutions, and descriptive marking rubrics for {boardPaper.boardName}.
                      </p>
                    </div>
                  </div>

                  {/* Bookmark Prompt Card */}
                  <div className="flex items-center gap-3.5 p-4 rounded-xl bg-brand-navy-light/40 border border-brand-gold/20 text-sm">
                    <Bookmark className="w-5 h-5 text-brand-gold shrink-0" aria-hidden="true" />
                    <p className="text-text-secondary">
                      <strong className="text-text-primary font-semibold">Bookmark this page</strong>:
                      Press{" "}
                      <kbd className="px-1.5 py-0.5 rounded bg-bg-card border border-border-subtle text-xs text-brand-gold font-mono">
                        Ctrl + D
                      </kbd>{" "}
                      (or{" "}
                      <kbd className="px-1.5 py-0.5 rounded bg-bg-card border border-border-subtle text-xs text-brand-gold font-mono">
                        ⌘ + D
                      </kbd>{" "}
                      on Mac) to easily access these verified board papers once full solutions are published.
                    </p>
                  </div>
                </section>
              )}

              {/* In-Content Ad 1 */}
              <AdPlaceholder position="in-content-1" />

              {/* Board-Specific Details Grid */}
              <section
                aria-labelledby="board-details-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-6"
              >
                <div className="flex items-center gap-2.5 border-b border-border-subtle pb-4">
                  <ShieldCheck className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="board-details-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Official Board Details & Examination Blueprint
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <Building2 className="w-4 h-4" />
                      <span>Examining Authority</span>
                    </div>
                    <p className="text-sm font-medium text-text-primary">{boardPaper.boardName}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <MapPin className="w-4 h-4" />
                      <span>State Jurisdiction</span>
                    </div>
                    <p className="text-sm font-medium text-text-primary">{boardPaper.state}, India</p>
                  </div>

                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5 sm:col-span-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <GraduationCap className="w-4 h-4" />
                      <span>Target Class & Standard</span>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {boardPaper.class} — Curriculum aligned with state board directives and national education framework.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5 sm:col-span-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <FileText className="w-4 h-4" />
                      <span>Exam Format & Coverage</span>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {boardPaper.examTypes.join(" • ")} covering objective multiple choice questions (OMR) and descriptive theory problems.
                    </p>
                  </div>
                </div>
              </section>

              {/* Preparation Tips Section */}
              <section
                aria-labelledby="board-tips-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="board-tips-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Board Exam Scoring Strategy & Preparation Tips
                  </h2>
                </div>

                <ul className="space-y-3.5 text-sm sm:text-base text-text-secondary">
                  {preparationStrategies.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-brand-gold shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Social Share Buttons */}
              <section
                aria-label="Share this board paper"
                className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-3"
              >
                <h3 className="font-heading text-base font-semibold text-text-primary">
                  Share this Board Paper with Fellow Students
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary">
                  Help classmates prepare by sharing this verified model question paper and objective guide.
                </p>
                <div className="pt-2">
                  <ShareButton title={boardPaper.title} url={pageUrl} />
                </div>
              </section>

              {/* In-Content Ad 2 */}
              <AdPlaceholder position="in-content-2" />

              {/* FAQ Section targeting Google PAA */}
              <section
                aria-labelledby="board-faqs-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="board-faqs-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="divide-y divide-border-subtle/80 space-y-2 pt-2">
                  {boardPaper.faqs.map((faq, index) => (
                    <details key={index} className="group py-3 select-none cursor-pointer">
                      <summary className="flex items-center justify-between font-medium text-text-primary text-sm sm:text-base group-hover:text-brand-gold transition-colors">
                        <span>{faq.question}</span>
                        <span className="text-brand-gold text-lg transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="text-sm text-text-secondary mt-2.5 leading-relaxed pl-1">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>

              {/* Email Signup at Bottom of Content */}
              <EmailSignup
                variant="card"
                title={`Get ${boardPaper.boardName} Exam Updates`}
                subtitle="Join students getting newly solved papers, question blueprints, and marking rubrics delivered to their inbox."
              />
            </div>

            {/* Right Column (Sidebar, 30% / 4 of 12 cols) */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Sidebar Top Ad */}
              <AdPlaceholder position="sidebar-top" />

              {/* Board Overview Card */}
              <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-5">
                <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
                  <GraduationCap className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    Board Quick Facts
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Board Name</span>
                      <span className="text-text-primary font-medium text-xs leading-relaxed block">
                        {boardPaper.boardName}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">State</span>
                      <span className="text-text-primary font-medium">{boardPaper.state}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Standard / Class</span>
                      <span className="text-text-primary font-medium">{boardPaper.class}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Exam Series</span>
                      <span className="text-text-primary font-medium">{boardPaper.examTypes.join(" • ")}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Email Signup in Sidebar */}
              <EmailSignup variant="compact" />

              {/* Related Papers Section */}
              <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
                <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    Related Study Material
                  </h3>
                  <span className="text-xs text-text-muted">
                    {relatedPapers.length} Available
                  </span>
                </div>

                {relatedPapers.length > 0 ? (
                  <div className="space-y-3">
                    {relatedPapers.map((paper) => (
                      <Link
                        key={paper.id}
                        href={getPaperPath(paper)}
                        className="group block p-3.5 rounded-xl border border-border-subtle bg-bg-body/60 hover:border-brand-gold/50 hover:bg-brand-navy-light/40 transition-all duration-fast"
                      >
                        <h4 className="text-sm font-medium text-text-primary group-hover:text-brand-gold transition-colors line-clamp-2">
                          {paper.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-2 text-xs text-text-muted">
                          <span className="text-brand-gold font-medium">{paper.class}</span>
                          <span>•</span>
                          <span>{paper.subject}</span>
                          <ArrowRight className="w-3 h-3 text-text-muted group-hover:text-brand-gold group-hover:translate-x-0.5 transition-all ml-auto" />
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="py-2 space-y-2">
                    <p className="text-xs text-text-secondary">
                      Explore our complete collection of state board and central board exam papers.
                    </p>
                    <Link
                      href="/board"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold hover:underline"
                    >
                      <span>Browse All Board Papers</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Sidebar Bottom Ad */}
              <AdPlaceholder position="sidebar-bottom" />
            </aside>
          </div>
        </main>

        {/* Before Footer Ad (Commented until AdSense approval) */}
        {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <AdPlaceholder position="before-footer" />
        </div> */}
      </div>
    </>
  );
}
