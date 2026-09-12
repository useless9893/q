import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  BookOpen,
  Bookmark,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Clock,
  Award,
  FileText,
  ArrowRight,
  User,
  GraduationCap,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { ShareButton } from "@/components/ui/ShareButton";
import { AdPlaceholder } from "@/components/monetization/AdPlaceholder";
import { EmailSignup } from "@/components/monetization/EmailSignup";
import { SITE_CONFIG } from "@/lib/constants";
import { getChapterBySlug, getAllChapters } from "@/data/chapters";

interface ChapterPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * Pre-renders all chapter Q&A pages statically at build time.
 */
export async function generateStaticParams() {
  const chapters = getAllChapters();
  return chapters.map((chapter) => ({
    slug: chapter.slug,
  }));
}

/**
 * Generates dynamic SEO metadata targeting high-volume chapter keywords.
 */
export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);

  if (!chapter) {
    return {
      title: "Chapter Not Found",
      description: "The requested literature chapter questions and answers could not be found on QuestionBodh.",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}/chapter-questions/${chapter.slug}`;

  const isHindi = chapter.language.toLowerCase() === "hindi";

  return {
    title: `${chapter.chapterName} — Questions and Answers | Summary & Solutions`,
    description: chapter.description,
    keywords: chapter.keywords,
    alternates: {
      canonical: pageUrl,
      languages: isHindi ? { hi: pageUrl } : undefined,
    },
    openGraph: {
      title: `${chapter.chapterName} — Questions and Answers | QuestionBodh`,
      description: chapter.description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: isHindi ? "hi_IN" : "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${chapter.chapterName} — Questions and Answers | QuestionBodh`,
      description: chapter.description,
    },
    other: isHindi
      ? {
          "content-language": "hi",
        }
      : undefined,
  };
}

export default async function ChapterDetailPage({ params }: ChapterPageProps) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);

  if (!chapter) {
    notFound();
  }

  const isHindi = chapter.language.toLowerCase() === "hindi";
  const pageUrl = `${SITE_CONFIG.url}/chapter-questions/${chapter.slug}`;

  // Find related chapters from the verified list
  const allChapters = getAllChapters();
  const relatedChapters = allChapters.filter((c) => c.slug !== chapter.slug);

  // Schema.org WebPage & FAQPage JSON-LD for rich snippets
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: `${chapter.chapterName} — Questions and Answers`,
        description: chapter.description,
        inLanguage: isHindi ? "hi" : "en",
        educationalLevel: chapter.class,
        about: {
          "@type": "Thing",
          name: `${chapter.subject} Chapter Solutions`,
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
        headline: `${chapter.chapterName} — Questions and Answers`,
        description: chapter.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        inLanguage: isHindi ? "hi" : "en",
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
          name: `${chapter.subject} Chapter Solutions`,
        },
        educationalLevel: chapter.class,
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: chapter.faqs.map((faq) => ({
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
    { label: "Chapter Q&A", href: "/chapter-questions" },
    { label: chapter.chapterName, href: `/chapter-questions/${chapter.slug}` },
  ];

  const literatureTips = [
    "Reference to Context (RTC) Mastery: Carefully identify the speaker, listener, and situational backdrop before answering sub-questions.",
    "Character Sketch Framework: Always cite concrete textual actions, dialogue nuances, and character evolution rather than generic descriptions.",
    "Word Limits & Analytical Value Points: For 2-mark questions provide two crisp analytical points; for 4–5 mark questions write an introduction, text evidence, and concluding insight.",
    "Authorial Intent & Literary Devices: Mention figurative devices (irony, metaphors, satire, symbolism) and author tone to secure top-tier marks from evaluators.",
    "Avoid Mere Plot Retelling: Answer 'why' and 'how' character choices reflect core themes instead of simply summarizing the storyline.",
  ];

  return (
    <>
      {/* Dynamic <html lang="hi"> override for Hindi literature chapters */}
      {isHindi && (
        <script
          id="hindi-chapter-lang-override"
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
        {/* Breadcrumb Bar */}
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
              <span>Chapter Study Guide • {chapter.genre}</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              {chapter.chapterName} — Questions and Answers
            </h1>

            <p className="text-text-secondary text-sm sm:text-base max-w-3xl leading-relaxed">
              {chapter.description}
            </p>

            {/* Meta Info Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Badge variant="default">Board: {chapter.board}</Badge>
              <Badge variant="info">Level: {chapter.class}</Badge>
              <Badge variant="warning">Subject: {chapter.subject}</Badge>
              <Badge variant="success">Language: {chapter.language}</Badge>
              <span className="text-xs text-text-muted px-2.5 py-0.5 rounded-full border border-border-subtle bg-bg-card/60">
                Author: {chapter.author}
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
              {/* Chapter Content Area: In Preparation State */}
              <section
                aria-labelledby="chapter-content-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center shrink-0">
                    <BookOpen className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                  </div>
                  <div>
                    <h2
                      id="chapter-content-heading"
                      className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
                    >
                      Questions and answers for this chapter are being prepared
                    </h2>
                    <p className="text-text-secondary text-sm sm:text-base mt-1.5 leading-relaxed">
                      Our academic literature faculty is compiling comprehensive solutions for{" "}
                      <strong className="text-text-primary">{chapter.chapterName}</strong>,
                      including extract-based questions, character sketches, short/long analytical
                      questions, and textbook workbook solutions.
                    </p>
                  </div>
                </div>

                {/* Bookmark Prompt Card */}
                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-brand-navy-light/40 border border-brand-gold/20 text-sm">
                  <Bookmark className="w-5 h-5 text-brand-gold shrink-0" aria-hidden="true" />
                  <p className="text-text-secondary">
                    <strong className="text-text-primary font-semibold">Bookmark this chapter</strong>:
                    Press{" "}
                    <kbd className="px-1.5 py-0.5 rounded bg-bg-card border border-border-subtle text-xs text-brand-gold font-mono">
                      Ctrl + D
                    </kbd>{" "}
                    (or{" "}
                    <kbd className="px-1.5 py-0.5 rounded bg-bg-card border border-border-subtle text-xs text-brand-gold font-mono">
                      ⌘ + D
                    </kbd>{" "}
                    on Mac) to easily access the full answer bank when updates go live.
                  </p>
                </div>
              </section>

              {/* In-Content Ad 1 */}
              <AdPlaceholder position="in-content-1" />

              {/* Tips: How to score full marks in literature questions */}
              <section
                aria-labelledby="literature-tips-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="literature-tips-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    How to score full marks in literature questions
                  </h2>
                </div>

                <ul className="space-y-3.5 text-sm sm:text-base text-text-secondary">
                  {literatureTips.map((tip, index) => (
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
                aria-label="Share this study resource"
                className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-3"
              >
                <h3 className="font-heading text-base font-semibold text-text-primary">
                  Share this Chapter Q&A with Classmates
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary">
                  Help fellow students prepare for exams and master school literature syllabus.
                </p>
                <div className="pt-2">
                  <ShareButton title={`${chapter.chapterName} Questions and Answers`} url={pageUrl} />
                </div>
              </section>

              {/* In-Content Ad 2 */}
              <AdPlaceholder position="in-content-2" />

              {/* FAQ Section targeting Google "People Also Ask" */}
              <section
                aria-labelledby="chapter-faqs-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="chapter-faqs-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Frequently Asked Questions (अक्सर पूछे जाने वाले प्रश्न)
                  </h2>
                </div>

                <div className="divide-y divide-border-subtle/80 space-y-2 pt-2">
                  {chapter.faqs.map((faq, index) => (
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
                title={`Get Class ${chapter.class} ${chapter.subject} Q&A Updates`}
                subtitle="Join students and teachers receiving solved chapter exercises, character sketches, and revision guides."
              />
            </div>

            {/* Right Column (Sidebar, 30% / 4 of 12 cols) */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Sidebar Top Ad */}
              <AdPlaceholder position="sidebar-top" />

              {/* Chapter Overview Card */}
              <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-5">
                <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
                  <BookOpen className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    Chapter Overview
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <User className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Author / Poet</span>
                      <span className="text-text-primary font-medium">{chapter.author}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Target Level</span>
                      <span className="text-text-primary font-medium">{chapter.class}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Subject & Genre</span>
                      <span className="text-text-primary font-medium">
                        {chapter.subject} • {chapter.genre}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Revision Duration</span>
                      <span className="text-text-primary font-medium">20 to 30 Minutes</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Board Scope</span>
                      <span className="text-text-primary font-medium">{chapter.board}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Email Signup in Sidebar */}
              <EmailSignup variant="compact" />

              {/* Related Chapters in Sidebar */}
              <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
                <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                  <h3 className="font-heading text-lg font-bold text-text-primary">
                    Related Chapters
                  </h3>
                  <span className="text-xs text-text-muted">
                    {relatedChapters.length} Available
                  </span>
                </div>

                <div className="space-y-3">
                  {relatedChapters.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/chapter-questions/${rel.slug}`}
                      className="group block p-3.5 rounded-xl border border-border-subtle bg-bg-body/60 hover:border-brand-gold/50 hover:bg-brand-navy-light/40 transition-all duration-fast"
                    >
                      <h4 className="text-sm font-medium text-text-primary group-hover:text-brand-gold transition-colors line-clamp-2">
                        {rel.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-2 text-xs text-text-muted">
                        <span className="text-brand-gold font-medium">{rel.author}</span>
                        <span>•</span>
                        <span>{rel.language}</span>
                        <ArrowRight className="w-3 h-3 text-text-muted group-hover:text-brand-gold group-hover:translate-x-0.5 transition-all ml-auto" />
                      </div>
                    </Link>
                  ))}
                </div>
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
