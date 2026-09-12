import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Brain, Award, BookOpen, CheckCircle, ArrowRight, Globe } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/gk`;

export const metadata: Metadata = {
  title: "General Knowledge (GK) Questions & Online Quiz | QuestionBodh",
  description:
    "Practice top General Knowledge (GK) questions and interactive quizzes in English and Hindi. Covers Indian History, Geography, Science, Constitution, and Current Affairs.",
  alternates: {
    canonical: pageUrl,
    languages: {
      en: `${SITE_CONFIG.url}/gk/english`,
      hi: `${SITE_CONFIG.url}/gk/hindi`,
      "x-default": pageUrl,
    },
  },
  openGraph: {
    title: "General Knowledge (GK) Questions & Online Quiz | QuestionBodh",
    description:
      "Practice top General Knowledge (GK) questions and interactive quizzes in English and Hindi for competitive and school exams.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "General Knowledge (GK) Questions & Online Quiz | QuestionBodh",
    description:
      "Practice top General Knowledge (GK) questions and interactive quizzes in English and Hindi for competitive exams.",
  },
};

export default function GKHubPage() {
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "GK Questions", href: "/gk" },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: "General Knowledge (GK) Questions & Online Quizzes",
        description:
          "Curated collection of interactive General Knowledge (GK) quizzes in English and Hindi covering History, Geography, Science, and Polity.",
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
              <span>Interactive GK Quiz & Practice Portal</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-white leading-tight">
              General Knowledge <span className="text-brand-gold">Questions & Quizzes</span>
            </h1>

            <p className="text-text-secondary text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Test and improve your knowledge across Indian History, Geography, General Science, Indian Polity, and Current Affairs with timed quizzes and in-depth answer explanations.
            </p>
          </div>
        </header>

        {/* Language Selection Cards */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* English GK Card */}
            <div className="p-8 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold hover:shadow-glow transition-all duration-normal flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-brand-navy-light/80 border border-border-subtle flex items-center justify-center text-brand-gold">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold">
                    English Medium
                  </span>
                  <h2 className="font-heading text-2xl font-bold text-text-primary mt-1">
                    GK Questions & Quiz
                  </h2>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">
                  Practice 10 high-yield questions covering ancient & modern history, world geography, scientific inventions, and constitution articles with immediate score calculation.
                </p>
                <div className="space-y-2 pt-2 text-xs text-text-muted">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>Timed 10-Question Test Engine</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>Instant Performance Analysis & Explanations</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border-subtle">
                <Link
                  href="/gk/english"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-brand-gold text-brand-navy-dark font-semibold text-sm hover:bg-brand-gold-light transition-all shadow-md"
                >
                  <span>Start English GK Quiz</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Hindi GK Card */}
            <div className="p-8 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold hover:shadow-glow transition-all duration-normal flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-brand-navy-light/80 border border-border-subtle flex items-center justify-center text-brand-gold">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-gold">
                    हिन्दी माध्यम
                  </span>
                  <h2 className="font-heading text-2xl font-bold text-text-primary mt-1">
                    सामान्य ज्ञान प्रश्नोत्तरी (Hindi GK)
                  </h2>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">
                  भारतीय इतिहास, भूगोल, सामान्य विज्ञान, और संविधान पर आधारित महत्वपूर्ण वस्तुनिष्ठ प्रश्न। प्रतियोगी परीक्षाओं के लिए विशेष अभ्यास क्विज।
                </p>
                <div className="space-y-2 pt-2 text-xs text-text-muted">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>10 वस्तुनिष्ठ प्रश्न (MCQs) व्याख्या सहित</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>तुरंत परिणाम एवं उत्तर कुंजी</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border-subtle">
                <Link
                  href="/gk/hindi"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-brand-gold text-brand-navy-dark font-semibold text-sm hover:bg-brand-gold-light transition-all shadow-md"
                >
                  <span>हिन्दी क्विज शुरू करें</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Educational Guidelines */}
          <section className="p-6 sm:p-8 rounded-2xl bg-bg-card/50 border border-border-subtle space-y-4">
            <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary flex items-center gap-2">
              <Award className="w-5 h-5 text-brand-gold" />
              <span>GK Preparation Tips for Competitive Exams</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-text-secondary leading-relaxed">
              <div className="p-4 rounded-xl bg-bg-card border border-border-subtle/70">
                <strong className="text-text-primary block mb-1">Daily Revision Strategy:</strong>
                Dedicate 20–30 minutes daily to practicing mixed objective questions to reinforce long-term recall across dates, articles, and scientific terms.
              </div>
              <div className="p-4 rounded-xl bg-bg-card border border-border-subtle/70">
                <strong className="text-text-primary block mb-1">Focus on Concept Explanations:</strong>
                Always review why incorrect options are wrong. Understanding the context turns 1 question into 4 learning opportunities.
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
