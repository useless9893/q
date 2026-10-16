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
  MapPin,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { ShareButton } from "@/components/ui/ShareButton";
import { AdPlaceholder } from "@/components/monetization/AdPlaceholder";
import { EmailSignup } from "@/components/monetization/EmailSignup";
import { SITE_CONFIG } from "@/lib/constants";
import { getUniversityBySlug, getAllUniversities } from "@/data/universities";
import { PAPERS, getPaperPath } from "@/data/papers";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * Pre-renders all university pages statically at build time.
 */
export async function generateStaticParams() {
  const universities = getAllUniversities();
  return universities.map((u) => ({
    slug: u.slug,
  }));
}

/**
 * Generates dynamic SEO metadata, OpenGraph tags, and Twitter Cards per university.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const university = getUniversityBySlug(slug);

  if (!university) {
    return {
      title: "University Not Found",
      description: "The requested university question papers could not be found on QuestionBodh.",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}/university/${university.slug}`;

  return {
    title: `${university.name} Question Papers (PDF Download & Model Papers)`,
    description: university.description,
    keywords: university.keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${university.title} | QuestionBodh`,
      description: university.description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${university.title} | QuestionBodh`,
      description: university.description,
    },
  };
}

export default async function UniversityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const university = getUniversityBySlug(slug);

  if (!university) {
    notFound();
  }

  const pageUrl = `${SITE_CONFIG.url}/university/${university.slug}`;

  // Find related papers
  const relatedPapers = university.relatedPaperIds
    .map((id) => PAPERS.find((p) => p.id === id))
    .filter((p): p is (typeof PAPERS)[0] => Boolean(p));

  // Schema.org CollegeOrUniversity & FAQPage JSON-LD
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollegeOrUniversity",
        "@id": pageUrl,
        name: university.name,
        alternateName: university.shortName,
        url: pageUrl,
        description: university.description,
        address: {
          "@type": "PostalAddress",
          streetAddress: university.location.address,
          addressLocality: university.location.city,
          addressRegion: university.location.state,
          addressCountry: university.location.country,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: university.title,
        description: university.description,
        inLanguage: "en",
        about: {
          "@type": "Thing",
          name: `${university.name} Examination Papers`,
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
        headline: university.title,
        description: university.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        inLanguage: "en",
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
          name: `${university.name} Examination Papers`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: university.faqs.map((faq) => ({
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
    { label: "Universities", href: "/university" },
    { label: university.name, href: `/university/${university.slug}` },
  ];

  const universityExamTips = [
    "Prioritize questions from the last 5 semester exams — university question banks typically feature 60% repeated or variant questions.",
    "Master the internal choice options in each module (Section A vs Section B) to optimize revision time for high-weightage units.",
    "Follow university evaluation guidelines: structure descriptive 10-mark and 16-mark answers with clear introductions, labeled diagrams, and step derivations.",
    "Solve previous End-Term Exam (ETE) papers within a strict 3-hour timer to calibrate speed across objective and subjective sections.",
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
              <span>{university.universityType} • Established {university.established}</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              {university.name} Question Papers
            </h1>

            <p className="text-text-secondary text-sm sm:text-base max-w-3xl leading-relaxed">
              {university.description}
            </p>

            {/* Meta Info Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Badge variant="default">
                <MapPin className="w-3 h-3 inline mr-1" />
                {university.location.city}, {university.location.state}
              </Badge>
              <Badge variant="info">Type: {university.universityType}</Badge>
              <Badge variant="warning">Accreditation: {university.accreditation}</Badge>
              <span className="text-xs text-text-muted px-2.5 py-0.5 rounded-full border border-border-subtle bg-bg-card/60">
                CBCS Semester Papers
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
              {/* Paper Content Area: Examination Blueprint & Syllabus Architecture */}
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
                        Official Academic Guide
                      </span>
                      <span className="text-xs text-text-muted">
                        UGC CBCS Evaluation Model
                      </span>
                    </div>
                    <h2
                      id="paper-content-heading"
                      className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
                    >
                      {university.shortName} Semester Question Paper Scheme & Pattern
                    </h2>
                    <p className="text-text-secondary text-sm sm:text-base mt-1.5 leading-relaxed">
                      Comprehensive examination blueprints and model question formats for undergraduate (B.A, B.Sc, B.Com, B.Tech) and postgraduate degrees at {university.name}.
                    </p>
                  </div>
                </div>

                {/* Examination Scheme Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-bg-card border border-border-subtle space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold">Part A: Core Concepts</span>
                    <h3 className="font-heading text-base font-bold text-text-primary">Short Answer / MCQs</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      10 compulsory 2-mark questions evaluating fundamental definitions, formulas, and terminology across all syllabus units.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-bg-card border border-border-subtle space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold">Part B: Analytical</span>
                    <h3 className="font-heading text-base font-bold text-text-primary">Medium Questions</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      5 internal-choice 5-mark questions testing analytical problem-solving, theoretical proofs, and unit-level derivations.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-bg-card border border-border-subtle space-y-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold">Part C: Descriptive</span>
                    <h3 className="font-heading text-base font-bold text-text-primary">Essay & Case Studies</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      3 comprehensive 15-mark essay questions evaluating detailed subject mastery, research applications, and case solutions.
                    </p>
                  </div>
                </div>

                {/* Practical Preparation Protocol */}
                <div className="p-4 rounded-xl bg-brand-navy-light/40 border border-brand-gold/20 space-y-2 text-xs">
                  <span className="font-semibold text-text-primary text-sm flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-brand-gold" />
                    How to Score Higher in {university.shortName} Semester Examinations
                  </span>
                  <p className="text-text-secondary leading-relaxed">
                    Prioritize previous semester end-term papers: questions frequently repeat from unit question banks with minor numerical variations. Ensure structured heading formatting with labeled diagrams and precise citations to secure full step marks from university evaluators.
                  </p>
                </div>
              </section>

              {/* In-Content Ad 1 */}
              <AdPlaceholder position="in-content-1" />

              {/* University-Specific Info Grid: Location, Courses, Departments */}
              <section
                aria-labelledby="university-details-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-6"
              >
                <div className="flex items-center gap-2.5 border-b border-border-subtle pb-4">
                  <ShieldCheck className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="university-details-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    University Profile, Courses & Academic Departments
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Location Card */}
                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <MapPin className="w-4 h-4" />
                      <span>Campus Location</span>
                    </div>
                    <p className="text-sm font-medium text-text-primary">{university.location.address}</p>
                    <p className="text-xs text-text-muted">
                      {university.location.city}, {university.location.state}, {university.location.country}
                    </p>
                  </div>

                  {/* University Type & Accreditation */}
                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <Building2 className="w-4 h-4" />
                      <span>Institution Details</span>
                    </div>
                    <p className="text-sm font-medium text-text-primary">{university.universityType}</p>
                    <p className="text-xs text-text-muted">{university.accreditation}</p>
                  </div>

                  {/* Degree Programs / Courses */}
                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2.5 sm:col-span-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <GraduationCap className="w-4 h-4" />
                      <span>Offered Degree Programs & Covered Courses</span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {university.courses.map((course, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md text-xs bg-bg-card border border-border-subtle text-text-secondary"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Academic Departments */}
                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2.5 sm:col-span-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <BookOpen className="w-4 h-4" />
                      <span>Academic Faculties & Departments</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {university.departments.map((dept, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-text-secondary">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                          <span>{dept}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Examination Pattern */}
                  <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5 sm:col-span-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <FileText className="w-4 h-4" />
                      <span>Exam Pattern & Grading Scheme</span>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{university.examPattern}</p>
                  </div>
                </div>
              </section>

              {/* Semester Exam Tips */}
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
                    University Semester Exam Preparation Strategy
                  </h2>
                </div>

                <ul className="space-y-3.5 text-sm sm:text-base text-text-secondary">
                  {universityExamTips.map((tip, index) => (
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
                aria-label="Share this question paper"
                className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-3"
              >
                <h3 className="font-heading text-base font-semibold text-text-primary">
                  Share with University Classmates
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary">
                  Help fellow students prepare for upcoming semester exams by sharing this page.
                </p>
                <div className="pt-2">
                  <ShareButton title={university.title} url={pageUrl} />
                </div>
              </section>

              {/* In-Content Ad 2 */}
              <AdPlaceholder position="in-content-2" />

              {/* FAQ Section targeting Google PAA */}
              <section
                aria-labelledby="university-faqs-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="university-faqs-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="divide-y divide-border-subtle/80 space-y-2 pt-2">
                  {university.faqs.map((faq, index) => (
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
                title={`Get ${university.name} Updates`}
                subtitle="Join university students getting previous semester question papers, internal exam solutions, and syllabus updates."
              />
            </div>

            {/* Right Column (Sidebar, 30% / 4 of 12 cols) */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Sidebar Top Ad */}
              <AdPlaceholder position="sidebar-top" />

              {/* University Fast Facts Card */}
              <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-5">
                <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
                  <Building2 className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    University Overview
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">State / Region</span>
                      <span className="text-text-primary font-medium">{university.location.state}, {university.location.country}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Recognition</span>
                      <span className="text-text-primary font-medium text-xs leading-relaxed block">
                        {university.accreditation}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Established</span>
                      <span className="text-text-primary font-medium">{university.established}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Exam Cycle</span>
                      <span className="text-text-primary font-medium">Odd & Even Semesters</span>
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
                      Explore degree semester papers and university archives in our university index.
                    </p>
                    <Link
                      href="/university"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold hover:underline"
                    >
                      <span>Browse All Universities</span>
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
