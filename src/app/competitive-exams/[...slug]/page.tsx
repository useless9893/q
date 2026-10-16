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
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { ShareButton } from "@/components/ui/ShareButton";
import { AdPlaceholder } from "@/components/monetization/AdPlaceholder";
import { EmailSignup } from "@/components/monetization/EmailSignup";
import { SITE_CONFIG } from "@/lib/constants";
import { getExamBySlug, getAllExams } from "@/data/exams";
import { PAPERS, getPaperPath } from "@/data/papers";

interface PageProps {
  params: Promise<{
    slug: string[];
  }>;
}

/**
 * Pre-renders all competitive exam pages statically at build time.
 */
export async function generateStaticParams() {
  const exams = getAllExams();
  return exams.map((exam) => ({
    slug: exam.slug,
  }));
}

/**
 * Generates dynamic SEO metadata with primary & secondary keywords and OpenGraph tags.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const exam = getExamBySlug(slug);

  if (!exam) {
    return {
      title: "Competitive Exam Not Found",
      description: "The requested competitive exam question paper could not be found on QuestionBodh.",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}${exam.fullPath}`;
  const ogImageUrl = `${SITE_CONFIG.url}/api/og?title=${encodeURIComponent(exam.title)}&category=${encodeURIComponent(`${exam.examName} (${exam.category})`)}&grade=${encodeURIComponent(exam.category)}&board=${encodeURIComponent(exam.conductingBody)}&description=${encodeURIComponent(exam.description)}`;

  return {
    title: `${exam.title} | Previous Year Papers & Model Solutions`,
    description: exam.description,
    keywords: exam.keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${exam.title} | QuestionBodh`,
      description: exam.description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_US",
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: exam.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${exam.title} | QuestionBodh`,
      description: exam.description,
      images: [ogImageUrl],
    },
  };
}

export default async function CompetitiveExamDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const exam = getExamBySlug(slug);

  if (!exam) {
    notFound();
  }

  const pageUrl = `${SITE_CONFIG.url}${exam.fullPath}`;

  // Find related question papers and exams
  const relatedPapers = exam.relatedPaperIds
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
        name: exam.title,
        description: exam.description,
        inLanguage: exam.language,
        about: {
          "@type": "EducationalOccupationalCredential",
          name: exam.examName,
          credentialCategory: exam.category,
          recognizedBy: {
            "@type": "Organization",
            name: exam.conductingBody,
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
        headline: exam.title,
        description: exam.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        inLanguage: exam.language,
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
          name: exam.examName,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: exam.faqs.map((faq) => ({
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
    { label: "Competitive Exams", href: "/competitive-exams" },
    { label: exam.title, href: exam.fullPath },
  ];

  const preparationStrategies = [
    "Analyze previous 3 to 5 years' question papers to recognize recurring topic weightages and high-yield questions.",
    "Practice under timed 3-hour exam conditions to build rapid speed, stress tolerance, and effective section prioritization.",
    "Master the specific exam blueprint — allocate initial minutes to high-confidence objective questions before tackling lengthier items.",
    "Develop accuracy first: in competitive exams with negative marking, avoid wild guesswork on uncertain multi-choice options.",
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
              <span>{exam.category} • Official Pattern</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              {exam.title}
            </h1>

            <p className="text-text-secondary text-sm sm:text-base max-w-3xl leading-relaxed">
              {exam.description}
            </p>

            {/* Meta Info Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Badge variant="default">Body: {exam.conductingBody}</Badge>
              <Badge variant="info">Duration: {exam.duration}</Badge>
              <Badge variant="warning">Subject: {exam.subject}</Badge>
              <Badge variant="success">Language: {exam.language}</Badge>
              <span className="text-xs text-text-muted px-2.5 py-0.5 rounded-full border border-border-subtle bg-bg-card/60">
                Years: {exam.years.join(", ")}
              </span>
            </div>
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
              {/* Paper Content Area: Detailed Exam Content */}
              {exam.id === "p31-upsc" ? (
                <section
                  aria-labelledby="upsc-guide-heading"
                  className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center shrink-0">
                      <FileText className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                    </div>
                    <div>
                      <h2
                        id="upsc-guide-heading"
                        className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
                      >
                        UPSC Civil Services Previous Year Papers & Exam Structure
                      </h2>
                      <p className="text-text-secondary text-sm sm:text-base mt-1.5 leading-relaxed">
                        Comprehensive analysis of UPSC CSE General Studies Paper 1 and CSAT Paper 2 with subject-wise weightage and question patterns.
                      </p>
                    </div>
                  </div>

                  {/* Stage 1: Prelims Blueprint */}
                  <div className="space-y-4 pt-2">
                    <h3 className="font-heading text-lg font-bold text-text-primary flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-brand-gold" />
                      Stage 1: Preliminary Examination Structure (Objective MCQs)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-text-primary text-sm">GS Paper 1 (General Studies)</span>
                          <span className="text-xs px-2 py-0.5 rounded bg-brand-gold/15 text-brand-gold font-mono font-bold">200 Marks</span>
                        </div>
                        <ul className="text-xs text-text-secondary space-y-1.5 list-disc pl-4">
                          <li>100 Multiple Choice Questions (2 marks each)</li>
                          <li>Negative marking: 1/3rd (0.66 marks deducted per incorrect answer)</li>
                          <li>Subjects: Indian Polity, Modern History, Geography, Economy, Ecology & Environment, General Science, Current Affairs</li>
                          <li>Determines cutoff for qualifying to Civil Services Mains</li>
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-text-primary text-sm">GS Paper 2 (CSAT Aptitude)</span>
                          <span className="text-xs px-2 py-0.5 rounded bg-brand-gold/15 text-brand-gold font-mono font-bold">200 Marks</span>
                        </div>
                        <ul className="text-xs text-text-secondary space-y-1.5 list-disc pl-4">
                          <li>80 Multiple Choice Questions (2.5 marks each)</li>
                          <li>Negative marking: 1/3rd (0.83 marks deducted per incorrect answer)</li>
                          <li>Sections: Reading Comprehension, Logical Reasoning, Analytical Ability, Data Interpretation</li>
                          <li>Qualifying only: Minimum 33% (66 marks) required</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Subject-Wise Weightage Analysis */}
                  <div className="space-y-3 pt-2">
                    <h3 className="font-heading text-base font-bold text-text-primary">
                      Subject-Wise Question Trends (Past 5 Years)
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-bg-body/40 border border-border-subtle">
                        <div className="text-text-muted">Polity & Governance</div>
                        <div className="text-base font-bold text-brand-gold mt-1">14–18 Qs</div>
                        <div className="text-[11px] text-text-secondary">Preamble, Fundamental Rights, Judiciary</div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-body/40 border border-border-subtle">
                        <div className="text-text-muted">Environment & Ecology</div>
                        <div className="text-base font-bold text-brand-gold mt-1">15–20 Qs</div>
                        <div className="text-[11px] text-text-secondary">Biodiversity, National Parks, Climate Accords</div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-body/40 border border-border-subtle">
                        <div className="text-text-muted">Economy & Dev.</div>
                        <div className="text-base font-bold text-brand-gold mt-1">15–20 Qs</div>
                        <div className="text-[11px] text-text-secondary">Banking, Inflation, Fiscal Policy, External Sector</div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-body/40 border border-border-subtle">
                        <div className="text-text-muted">History & Culture</div>
                        <div className="text-base font-bold text-brand-gold mt-1">12–16 Qs</div>
                        <div className="text-[11px] text-text-secondary">Freedom Struggle, Ancient Temples, Art</div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-body/40 border border-border-subtle">
                        <div className="text-text-muted">Science & Tech</div>
                        <div className="text-base font-bold text-brand-gold mt-1">10–14 Qs</div>
                        <div className="text-[11px] text-text-secondary">Biotech, Space, AI, Emerging Tech</div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-body/40 border border-border-subtle">
                        <div className="text-text-muted">Geography & Mapping</div>
                        <div className="text-base font-bold text-brand-gold mt-1">8–12 Qs</div>
                        <div className="text-[11px] text-text-secondary">River Systems, Places in News, Resources</div>
                      </div>
                    </div>
                  </div>

                  {/* High Yield Key Concepts */}
                  <div className="p-4 rounded-xl bg-brand-navy-light/40 border border-brand-gold/20 space-y-2 text-xs">
                    <span className="font-semibold text-text-primary text-sm flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-brand-gold" />
                      Key Strategy for Solving Previous Year Papers
                    </span>
                    <p className="text-text-secondary leading-relaxed">
                      Analyzing 2018–2023 UPSC question papers demonstrates that repeating themes (like Directive Principles of State Policy, money supply vs monetary base, wetland conservation treaties, and Indian National Congress sessions) account for over 30% of standard questions. Practice reverse-learning by reading all four options of previous year MCQs.
                    </p>
                  </div>
                </section>
              ) : (
                <section
                  aria-labelledby="exam-content-heading"
                  className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center shrink-0">
                      <FileCheck className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                    </div>
                    <div>
                      <h2
                        id="exam-content-heading"
                        className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
                      >
                        Question Paper & Answer Key Details
                      </h2>
                      <p className="text-text-secondary text-sm sm:text-base mt-1.5 leading-relaxed">
                        Curated previous years&apos; question papers, official syllabus blueprints, and verified answer keys for {exam.examName}.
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
                      on Mac) to easily return and practice model questions.
                    </p>
                  </div>
                </section>
              )}

              {/* In-Content Ad 1 */}
              <AdPlaceholder position="in-content-1" />

              {/* Exam-Specific Details Grid */}
              <section
                aria-labelledby="exam-details-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-6"
              >
                <div className="flex items-center gap-2.5 border-b border-border-subtle pb-4">
                  <ShieldCheck className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="exam-details-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Official Examination Details & Eligibility
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <Award className="w-4 h-4" />
                      <span>Exam Name</span>
                    </div>
                    <p className="text-sm font-medium text-text-primary">{exam.examName}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <Building2 className="w-4 h-4" />
                      <span>Conducting Body</span>
                    </div>
                    <p className="text-sm font-medium text-text-primary">{exam.conductingBody}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5 sm:col-span-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <GraduationCap className="w-4 h-4" />
                      <span>Eligibility Criteria</span>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{exam.eligibility}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5 sm:col-span-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <FileText className="w-4 h-4" />
                      <span>Exam Pattern & Blueprint</span>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{exam.examPattern}</p>
                  </div>
                </div>
              </section>

              {/* Preparation Tips Section */}
              <section
                aria-labelledby="exam-tips-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="exam-tips-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Competitive Strategy & Preparation Tips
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
                aria-label="Share this exam paper"
                className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-3"
              >
                <h3 className="font-heading text-base font-semibold text-text-primary">
                  Share this Question Paper with Candidates
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary">
                  Help fellow aspirants prepare by sharing this verified model question paper.
                </p>
                <div className="pt-2">
                  <ShareButton title={exam.title} url={pageUrl} />
                </div>
              </section>

              {/* In-Content Ad 2 */}
              <AdPlaceholder position="in-content-2" />

              {/* FAQ Section targeting Google PAA */}
              <section
                aria-labelledby="exam-faqs-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="exam-faqs-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="divide-y divide-border-subtle/80 space-y-2 pt-2">
                  {exam.faqs.map((faq, index) => (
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
                title={`Get ${exam.examName} Alerts & Materials`}
                subtitle="Join thousands of aspirants receiving previous years' question banks, exam pattern notifications, and detailed solutions."
              />
            </div>

            {/* Right Column (Sidebar, 30% / 4 of 12 cols) */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Sidebar Top Ad */}
              <AdPlaceholder position="sidebar-top" />

              {/* Exam Info Card */}
              <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-5">
                <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
                  <GraduationCap className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    Exam Overview
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Duration</span>
                      <span className="text-text-primary font-medium">{exam.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Total Marks / Score</span>
                      <span className="text-text-primary font-medium">{exam.totalMarks}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Conducting Body</span>
                      <span className="text-text-primary font-medium text-xs leading-relaxed block">
                        {exam.conductingBody}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Exam Format</span>
                      <span className="text-text-primary font-medium">{exam.examTypes.join(" • ")}</span>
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
                      Explore our complete collection of national and state competitive exam papers.
                    </p>
                    <Link
                      href="/competitive-exams"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold hover:underline"
                    >
                      <span>Browse All Competitive Exams</span>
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
