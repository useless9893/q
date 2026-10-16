import React from "react";
import Link from "next/link";
import {
  FileText,
  Bookmark,
  Clock,
  Award,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  ArrowRight,
  BookOpen,
  Download,
  FileDown,
  Eye,
  FileCheck,
} from "lucide-react";
import { Breadcrumb, BreadcrumbItem } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { ShareButton } from "@/components/ui/ShareButton";
import { AdPlaceholder } from "@/components/monetization/AdPlaceholder";
import { EmailSignup } from "@/components/monetization/EmailSignup";
import { SITE_CONFIG } from "@/lib/constants";
import { Paper, getPaperPath, getRelatedPapers } from "@/data/papers";

interface PaperPageTemplateProps {
  paper: Paper;
  breadcrumbItems: BreadcrumbItem[];
}

/**
 * Returns tailored preparation tips based on paper subject.
 */
function getPreparationTips(subject: string) {
  const s = subject.toLowerCase();

  if (s.includes("math")) {
    return [
      "Master standard formulas and theorems first by maintaining a separate formula cheat sheet.",
      "Always write intermediate derivation steps cleanly — partial marking accounts for up to 40% of your total score.",
      "Practice solving previous years' questions under a strict 2.5-hour timer to build speed and avoid exam anxiety.",
      "Double-check arithmetic calculations and units in final answers before submitting your paper.",
    ];
  }

  if (s.includes("bio") || s.includes("science")) {
    return [
      "Practice neat labeled diagrams for key physiological processes, cells, and experimental apparatus.",
      "Use precise biological and scientific terminology rather than conversational language in answers.",
      "Focus heavily on NCERT and state textbook summary tables, activity experiments, and chapter-end review questions.",
      "Categorize differences and comparisons into clean tabular formats to score full marks in descriptive sections.",
    ];
  }

  if (s.includes("social") || s.includes("history") || s.includes("geography")) {
    return [
      "Construct a chronological timeline for major historical events, treaties, and independence movements.",
      "Practice regular map pointing and geographic feature labeling for guaranteed scoring sections.",
      "Structure descriptive 5-mark answers with distinct subheadings and concise bullet points.",
      "Relate civics concepts with contemporary constitutional mechanisms and governance examples.",
    ];
  }

  if (s.includes("poem") || s.includes("hindi") || s.includes("bengali") || s.includes("telugu") || s.includes("english") || s.includes("sanskrit") || s.includes("urdu")) {
    return [
      "Read unseen comprehension passages and poems twice before looking at the questions to grasp the core theme.",
      "Highlight key keywords, poetic devices, metaphors, and tone in the text to answer reference-to-context questions.",
      "Practice standard grammar exercises, letter writing formats, and précis summaries daily.",
      "Pay attention to neat handwriting, proper punctuation, and spelling to maximize literature section marks.",
    ];
  }

  return [
    "Carefully analyze previous exam question weightage to prioritize high-yield units and recurring topics.",
    "Solve model question papers in realistic test conditions to refine your time management across sections.",
    "Formulate concise summary notes focusing on definitions, standard diagrams, and solved exemplars.",
    "Review marking schemes to understand exactly how points are distributed by examiners.",
  ];
}

export function PaperPageTemplate({ paper, breadcrumbItems }: PaperPageTemplateProps) {
  const relatedPapers = getRelatedPapers(paper);
  const pageUrl = `${SITE_CONFIG.url}${getPaperPath(paper)}`;
  const tips = getPreparationTips(paper.subject);

  const isHindi = paper.language.toLowerCase() === "hindi";

  const paperFaqs = [
    {
      question: "When will the full question paper with solutions be published?",
      answer: `Our academic editorial team is actively transcribing and verifying questions from official archives for ${paper.title}. Full questions and step-by-step solutions will be updated right here.`,
    },
    {
      question: `Are these ${paper.subject} question papers based on the official syllabus?`,
      answer: `Yes. All question papers for Class ${paper.class} (${paper.board}) strictly follow the official textbook curriculum, marking schemes, and blueprints released by the respective education boards.`,
    },
    {
      question: `Can I download this ${paper.title} as a PDF or save for offline study?`,
      answer:
        "Yes. You can use your browser's Print feature (Ctrl+P or Cmd+P) to save this entire verified question set directly as a clean PDF. Furthermore, all papers you open are automatically cached offline by QuestionBodh so you can practice even without an internet connection.",
    },
  ];

  // Schema.org Article, LearningResource, FAQPage & WebPage JSON-LD
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: paper.title,
        description: paper.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        inLanguage: isHindi ? "hi" : paper.language ? paper.language.toLowerCase() : "en",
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
          name: paper.subject,
        },
        educationalLevel: paper.class,
      },
      {
        "@type": "LearningResource",
        "@id": `${pageUrl}#learning-resource`,
        name: paper.title,
        description: paper.description,
        learningResourceType: "Exam paper",
        educationalLevel: `Class ${paper.class}`,
        assesses: paper.subject,
        url: pageUrl,
        inLanguage: isHindi ? "hi" : paper.language ? paper.language.toLowerCase() : "en",
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: paperFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: paper.title,
        description: paper.description,
        inLanguage: isHindi ? "hi" : paper.language,
        educationalLevel: paper.class,
        about: {
          "@type": "Thing",
          name: paper.subject,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
      },
    ],
  };

  return (
    <>
      {/* Dynamic <html lang="hi"> override for Hindi question papers */}
      {isHindi && (
        <script
          id="hindi-paper-lang-override"
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.lang = "hi";`,
          }}
        />
      )}

      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-bg-body text-text-primary" lang={isHindi ? "hi" : "en"}>
        {/* Header Breadcrumb Container */}
        <div className="border-b border-border-subtle bg-bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <Breadcrumb items={breadcrumbItems} />
          </div>
        </div>

        {/* Hero / Title Section */}
        <section className="border-b border-border-subtle bg-radial from-brand-navy-light/40 via-bg-body to-bg-body py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              {paper.title}
            </h1>

            <p className="text-text-secondary text-sm sm:text-base max-w-3xl leading-relaxed">
              {paper.description}
            </p>

            {/* Meta Info Bar */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Badge variant="default">
                Board: {paper.board}
              </Badge>
              <Badge variant="info">
                Years: {paper.years.join(", ")}
              </Badge>
              <Badge variant="warning">
                Subject: {paper.subject}
              </Badge>
              <Badge variant="success">
                Language: {paper.language}
              </Badge>
              {paper.examTypes.length > 0 && (
                <span className="text-xs text-text-muted px-2 py-0.5 rounded-full border border-border-subtle bg-bg-card/60">
                  Exams: {paper.examTypes.join(" • ")}
                </span>
              )}
            </div>

            {/* Direct Download Hero Action Bar */}
            {paper.downloads && paper.downloads.length > 0 && (
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <a
                  href="#download-papers"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gold text-brand-navy-dark font-semibold text-sm shadow-md hover:brightness-110 active:scale-[0.98] transition-all"
                >
                  <FileDown className="w-4 h-4" />
                  Download Verified Question Paper ({paper.downloads.length} Set{paper.downloads.length > 1 ? "s" : ""} Available)
                </a>
                <span className="text-xs text-text-secondary flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Free PDF • Instant Download • No Sign-up
                </span>
              </div>
            )}
          </div>
        </section>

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
              {paper.downloads && paper.downloads.length > 0 ? (
                <section
                  id="download-papers"
                  aria-labelledby="paper-content-heading"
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
                            {paper.downloads.length} Paper{paper.downloads.length > 1 ? "s" : ""} Available
                          </span>
                        </div>
                        <h2
                          id="paper-content-heading"
                          className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
                        >
                          Official & Model Question Papers (PDF)
                        </h2>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-text-secondary leading-relaxed">
                    Download verified previous year and government model question papers for {paper.title}.
                    Each question paper includes standard sectional divisions, marking criteria, and practice questions.
                  </p>

                  {/* Download Cards Grid */}
                  <div className="space-y-4">
                    {paper.downloads.map((item, idx) => (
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

                        {/* Action Buttons */}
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
                        href={paper.downloads[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-brand-gold hover:underline font-medium"
                      >
                        Open Fullscreen ↗
                      </a>
                    </div>
                    <div className="w-full rounded-xl overflow-hidden border border-border-subtle bg-bg-card/90 shadow-inner">
                      <iframe
                        src={`${paper.downloads[0].url}#toolbar=0`}
                        title={paper.downloads[0].title}
                        className="w-full h-[550px] sm:h-[650px] border-none"
                      />
                    </div>
                  </div>
                </section>
              ) : (
                <section
                  aria-labelledby="paper-content-heading"
                  className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-brand-navy-light/40 to-bg-card border border-brand-gold/30 shadow-md space-y-6"
                >
                  <div className="flex items-start gap-4 border-b border-border-subtle/80 pb-5">
                    <div className="w-12 h-12 rounded-xl bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center shrink-0">
                      <FileCheck className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          Curriculum Blueprint
                        </span>
                        <span className="text-xs text-text-muted">
                          Official Examination Framework
                        </span>
                      </div>
                      <h2
                        id="paper-content-heading"
                        className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
                      >
                        {paper.title} — Syllabus & Question Scheme
                      </h2>
                      <p className="text-text-secondary text-sm sm:text-base mt-1.5 leading-relaxed">
                        Complete academic framework, sectional evaluation breakdown, and high-frequency topics for {paper.title}.
                      </p>
                    </div>
                  </div>

                  {/* Sectional Blueprint Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div className="p-4 rounded-xl bg-bg-card border border-border-subtle space-y-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold">Section A: Objectives</span>
                      <h3 className="font-heading text-base font-bold text-text-primary">Definitions & MCQs</h3>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        Evaluates recall of essential laws, definitions, terminology, and foundational formulas with 1 to 2 mark questions.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-bg-card border border-border-subtle space-y-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold">Section B: Application</span>
                      <h3 className="font-heading text-base font-bold text-text-primary">Short Problems</h3>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        Assesses concept application, intermediate numerical derivation, and contextual explanations with 4 to 6 marks per question.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-bg-card border border-border-subtle space-y-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold">Section C: In-Depth</span>
                      <h3 className="font-heading text-base font-bold text-text-primary">Long Answer Proofs</h3>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        Comprehensive long-answer questions testing analytical reasoning, step-by-step proofs, and practical case interpretations.
                      </p>
                    </div>
                  </div>

                  {/* High Yield Key Concepts */}
                  <div className="p-4 rounded-xl bg-brand-navy-light/40 border border-brand-gold/20 space-y-2 text-xs">
                    <span className="font-semibold text-text-primary text-sm flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-brand-gold" />
                      Academic Scoring Recommendation
                    </span>
                    <p className="text-text-secondary leading-relaxed">
                      Practice previous years&apos; question papers under strict time constraints. Present all formulas clearly before solving calculations, and ensure labeled diagrams are drawn for high-mark descriptive questions to achieve maximum marks.
                    </p>
                  </div>
                </section>
              )}

              {/* In-Content Ad 1 */}
              <AdPlaceholder position="in-content-1" />

              {/* Tips Section */}
              <section
                aria-labelledby="preparation-tips-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="preparation-tips-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    How to prepare for {paper.subject}
                  </h2>
                </div>

                <ul className="space-y-3.5 text-sm sm:text-base text-text-secondary">
                  {tips.map((tip, index) => (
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

              {/* Share Buttons Component */}
              <section
                aria-label="Share this question paper"
                className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-3"
              >
                <h3 className="font-heading text-base font-semibold text-text-primary">
                  Share this Question Paper with Classmates
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary">
                  Help fellow students prepare by sharing this verified model question paper.
                </p>
                <div className="pt-2">
                  <ShareButton title={paper.title} url={pageUrl} />
                </div>
              </section>

              {/* In-Content Ad 2 */}
              <AdPlaceholder position="in-content-2" />

              {/* FAQ Section */}
              <section
                aria-labelledby="faqs-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="faqs-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="divide-y divide-border-subtle/80 space-y-2 pt-2">
                  {paperFaqs.map((faq, index) => (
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
                title={`Get Class ${paper.class} ${paper.subject} Updates`}
                subtitle="Join students getting newly solved papers, question blueprints, and marking rubrics delivered to their inbox."
              />
            </div>

            {/* Right Column (Sidebar, 30% / 4 of 12 cols) */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Sidebar Top Ad */}
              <AdPlaceholder position="sidebar-top" />

              {/* Exam Info Card */}
              <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-5">
                <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
                  <BookOpen className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    Exam Overview
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Duration</span>
                      <span className="text-text-primary font-medium">2.5 to 3.0 Hours</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Total Marks</span>
                      <span className="text-text-primary font-medium">80 / 100 Marks</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Paper Pattern</span>
                      <span className="text-text-primary font-medium">
                        MCQs, Short Answers, and Long Descriptive Questions
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar Compact Email Signup */}
              <EmailSignup variant="compact" />

              {/* Related Papers Section */}
              <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
                <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    Related Papers
                  </h3>
                  <span className="text-xs text-text-muted">
                    {relatedPapers.length} Available
                  </span>
                </div>

                {relatedPapers.length > 0 ? (
                  <div className="space-y-3">
                    {relatedPapers.map((related) => (
                      <Link
                        key={related.id}
                        href={getPaperPath(related)}
                        className="group block p-3.5 rounded-xl border border-border-subtle bg-bg-body/60 hover:border-brand-gold/50 hover:bg-brand-navy-light/40 transition-all duration-fast"
                      >
                        <h4 className="text-sm font-medium text-text-primary group-hover:text-brand-gold transition-colors line-clamp-2">
                          {related.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-2 text-xs text-text-muted">
                          <span className="text-brand-gold font-medium">{related.class}</span>
                          <span>•</span>
                          <span>{related.subject}</span>
                          <ArrowRight className="w-3 h-3 text-text-muted group-hover:text-brand-gold group-hover:translate-x-0.5 transition-all ml-auto" />
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="py-2 space-y-2">
                    <p className="text-xs text-text-secondary">
                      Explore our complete question paper directory across all classes and subjects.
                    </p>
                    <Link
                      href="/question-papers"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold hover:underline"
                    >
                      <span>Browse All Question Papers</span>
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

export default PaperPageTemplate;
