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
  Download,
  FileDown,
  Eye,
  FileCheck,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { ShareButton } from "@/components/ui/ShareButton";
import { AdPlaceholder } from "@/components/monetization/AdPlaceholder";
import { EmailSignup } from "@/components/monetization/EmailSignup";
import { SITE_CONFIG } from "@/lib/constants";
import { getPoemBySlug, getAllPoems } from "@/data/poems";
import { PAPERS, getPaperPath } from "@/data/papers";

interface PoemPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * Pre-renders all known poem pages statically at build time.
 */
export async function generateStaticParams() {
  const poems = getAllPoems();
  return poems.map((poem) => ({
    slug: poem.slug,
  }));
}

/**
 * Generates dynamic SEO metadata targeting all 3 combined high-volume keywords:
 * 1. "unseen poem in hindi with questions and answers"
 * 2. "unseen poems with questions and answers in hindi"
 * 3. "hindi poem with questions and answers"
 */
export async function generateMetadata({ params }: PoemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const poem = getPoemBySlug(slug);

  if (!poem) {
    return {
      title: "Poem Not Found",
      description: "The requested Hindi poem could not be found on QuestionBodh.",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}/poems/${poem.slug}`;
  const isHindi = poem.language.toLowerCase() === "hindi" || poem.slug.includes("hindi");

  return {
    title: `${poem.title} | Solved Comprehension & Model Answers`,
    description: poem.description,
    keywords: poem.keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${poem.title} | QuestionBodh`,
      description: poem.description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: isHindi ? "hi_IN" : "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${poem.title} | QuestionBodh`,
      description: poem.description,
    },
    other: isHindi
      ? {
          "content-language": "hi",
        }
      : undefined,
  };
}

export default async function PoemDetailPage({ params }: PoemPageProps) {
  const { slug } = await params;
  const poem = getPoemBySlug(slug);

  if (!poem) {
    notFound();
  }

  const pageUrl = `${SITE_CONFIG.url}/poems/${poem.slug}`;

  // Find related question papers and study sets
  const relatedPapers = poem.relatedPaperIds
    .map((id) => PAPERS.find((p) => p.id === id))
    .filter((p): p is (typeof PAPERS)[0] => Boolean(p));

  // Schema.org WebPage & FAQPage JSON-LD for rich snippets
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: poem.title,
        description: poem.description,
        inLanguage: "hi",
        educationalLevel: poem.class,
        about: {
          "@type": "Thing",
          name: "Hindi Literature Comprehension (अपठित काव्यांश)",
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
        headline: poem.title,
        description: poem.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        inLanguage: "hi",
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
          name: "Hindi Literature Comprehension (अपठित काव्यांश)",
        },
        educationalLevel: poem.class,
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: poem.faqs.map((faq) => ({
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
    { label: poem.title, href: `/poems/${poem.slug}` },
  ];

  const preparationTips = [
    "Read the poem at least twice carefully before attempting the questions to grasp the core emotional tone (रस और मूल भाव).",
    "Identify figurative expressions and metaphorical meanings instead of relying solely on literal word translations.",
    "Formulate answers in your own words using clear, grammatically sound Hindi rather than copying stanza lines directly.",
    "For title selection (उपयुक्त शीर्षक), choose a concise phrase (2 to 4 words) that directly captures the central theme.",
  ];

  const isHindi = poem.language.toLowerCase() === "hindi" || poem.slug.includes("hindi");

  return (
    <>
      {/* Dynamic <html lang="hi"> override for Hindi poetry & comprehension */}
      {isHindi && (
        <script
          id="hindi-poem-lang-override"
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
              <span>{poem.hindiTitle}</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              {poem.title}
            </h1>

            <p className="text-text-secondary text-sm sm:text-base max-w-3xl leading-relaxed">
              {poem.description}
            </p>

            {/* Meta Info Bar */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Badge variant="default">Board: {poem.board}</Badge>
              <Badge variant="info">Level: {poem.class}</Badge>
              <Badge variant="warning">Subject: {poem.subject}</Badge>
              <Badge variant="success">Language: {poem.language}</Badge>
              <span className="text-xs text-text-muted px-2.5 py-0.5 rounded-full border border-border-subtle bg-bg-card/60">
                Reading Skills • खंड &apos;क&apos;
              </span>
            </div>

            {/* Direct Download Hero Action Bar */}
            {poem.downloads && poem.downloads.length > 0 && (
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <a
                  href="#download-poem-pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gold text-brand-navy-dark font-semibold text-sm shadow-md hover:brightness-110 active:scale-[0.98] transition-all"
                >
                  <FileDown className="w-4 h-4" />
                  अपठित काव्यांश PDF डाउनलोड करें (Free Download)
                </a>
                <span className="text-xs text-text-secondary flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> प्रश्न व आदर्श उत्तर सहित • 440 KB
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
              {/* Active Download Section OR Coming Soon State */}
              {poem.downloads && poem.downloads.length > 0 ? (
                <section
                  id="download-poem-pdf"
                  aria-labelledby="poem-content-heading"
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
                            Verified Material Available
                          </span>
                          <span className="text-xs text-text-muted">
                            QuestionBodh Academic Edition
                          </span>
                        </div>
                        <h2
                          id="poem-content-heading"
                          className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
                        >
                          हिंदी अपठित काव्यांश — अभ्यास प्रश्न व उत्तर (PDF)
                        </h2>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-text-secondary leading-relaxed">
                    कक्षा 6 से 12 तक के विद्यार्थियों के लिए हिंदी विषय के खंड &apos;क&apos; (अपठित बोध) हेतु तैयार
                    विशेष काव्यांश संग्रह। इसमें काव्यांश, उस पर आधारित वस्तुनिष्ठ (MCQ), लघु व दीर्घ उत्तरीय प्रश्न
                    तथा संपूर्ण उत्तर कुंजी सम्मिलित है।
                  </p>

                  {/* Download Cards Grid */}
                  <div className="space-y-4">
                    {poem.downloads.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-5 sm:p-6 rounded-xl bg-bg-card border border-border-subtle hover:border-brand-gold/50 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-5"
                      >
                        <div className="space-y-2 max-w-xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-brand-navy-light text-brand-gold border border-brand-gold/20">
                              CBSE & State Boards
                            </span>
                            <span className="text-[11px] text-text-muted">
                              कक्षा 6–12 हिंदी
                            </span>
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
                            <span>Quality: <strong className="text-text-primary">High-Res Printable</strong></span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex sm:flex-row md:flex-col lg:flex-row items-center gap-2.5 shrink-0">
                          <a
                            href={item.url}
                            download={item.filename}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-gold text-brand-navy-dark font-semibold text-sm hover:brightness-110 active:scale-[0.98] transition-all shadow-sm"
                          >
                            <Download className="w-4 h-4" />
                            <span>PDF डाउनलोड करें</span>
                          </a>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-border-subtle bg-bg-card/70 hover:border-brand-gold/50 text-text-primary text-sm font-medium transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            <span>ऑनलाइन पढ़ें</span>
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
                          काव्यांश ऑनलाइन पढ़ें (Online Document Preview)
                        </h3>
                      </div>
                      <a
                        href={poem.downloads[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-brand-gold hover:underline font-medium"
                      >
                        फुल स्क्रीन में खोलें ↗
                      </a>
                    </div>
                    <div className="w-full rounded-xl overflow-hidden border border-border-subtle bg-bg-card/90 shadow-inner">
                      <iframe
                        src={`${poem.downloads[0].url}#toolbar=0`}
                        title={poem.downloads[0].title}
                        className="w-full h-[550px] sm:h-[650px] border-none"
                      />
                    </div>
                  </div>
                </section>
              ) : (
                <section
                  aria-labelledby="poem-content-heading"
                  className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-gold/15 border border-brand-gold/30 flex items-center justify-center shrink-0">
                      <BookOpen className="w-6 h-6 text-brand-gold" aria-hidden="true" />
                    </div>
                    <div>
                      <h2
                        id="poem-content-heading"
                        className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
                      >
                        Poem Text, Questions & Answers are being prepared
                      </h2>
                      <p className="text-text-secondary text-sm sm:text-base mt-1.5 leading-relaxed">
                        Our Hindi academic editorial team is curating high-scoring unseen poems with
                        stanza-wise comprehension questions, MCQ choices, and model answer keys for
                        Classes 6 to 12.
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
                      on Mac) to quickly return when the complete poem sets and solved exercises are published.
                    </p>
                  </div>
                </section>
              )}

              {/* In-Content Ad 1 */}
              <AdPlaceholder position="in-content-1" />

              {/* Tips Section for Unseen Poems */}
              <section
                aria-labelledby="poem-tips-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="poem-tips-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Top Tips to Solve Hindi Unseen Poems (अपठित काव्यांश)
                  </h2>
                </div>

                <ul className="space-y-3.5 text-sm sm:text-base text-text-secondary">
                  {preparationTips.map((tip, index) => (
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
                aria-label="Share this study material"
                className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-3"
              >
                <h3 className="font-heading text-base font-semibold text-text-primary">
                  Share this Study Material with Friends & Classmates
                </h3>
                <p className="text-xs sm:text-sm text-text-secondary">
                  Help classmates prepare for Hindi reading comprehension and board exams.
                </p>
                <div className="pt-2">
                  <ShareButton title={poem.title} url={pageUrl} />
                </div>
              </section>

              {/* In-Content Ad 2 */}
              <AdPlaceholder position="in-content-2" />

              {/* FAQ Section targeting Google "People Also Ask" */}
              <section
                aria-labelledby="poem-faqs-heading"
                className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-5 h-5 text-brand-gold" aria-hidden="true" />
                  <h2
                    id="poem-faqs-heading"
                    className="font-heading text-xl font-bold text-text-primary"
                  >
                    Frequently Asked Questions (अक्सर पूछे जाने वाले प्रश्न)
                  </h2>
                </div>

                <div className="divide-y divide-border-subtle/80 space-y-2 pt-2">
                  {poem.faqs.map((faq, index) => (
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
                title="Get Free Hindi Study Material & Papers"
                subtitle="Join thousands of students and teachers receiving solved comprehension passages, practice tests, and syllabus updates."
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
                    Format & Marking Scheme
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Weightage</span>
                      <span className="text-text-primary font-medium">5 to 8 Marks</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Question Types</span>
                      <span className="text-text-primary font-medium">
                        MCQs, Stanza Questions & Title Identification
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="text-text-muted text-xs block">Recommended Time</span>
                      <span className="text-text-primary font-medium">12 to 15 Minutes</span>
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
                    Related Study Materials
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
                      Explore literature chapter solutions, poetry questions, and school study materials.
                    </p>
                    <Link
                      href="/chapter-questions"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold hover:underline"
                    >
                      <span>Browse Literature & Chapters</span>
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
