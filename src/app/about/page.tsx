import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Mail,
  Shield,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/about`;

export const metadata: Metadata = {
  title: "About QuestionBodh — Our Mission & Editorial Standards",
  description:
    "Learn about QuestionBodh — India's growing question paper hub for school, board, university, and competitive exam preparation. Our editorial team curates verified papers for students across all classes.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "About QuestionBodh — Our Mission & Editorial Standards",
    description:
      "Learn about QuestionBodh — India's growing question paper hub for school, board, university, and competitive exam preparation.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About QuestionBodh — Our Mission & Editorial Standards",
    description:
      "Learn about QuestionBodh — India's growing question paper hub for school, board, university, and competitive exam preparation.",
  },
};

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": pageUrl,
    name: "About QuestionBodh",
    description: "About QuestionBodh — India's growing question paper hub for school, board, university, and competitive exam preparation.",
    url: pageUrl,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      contactPoint: {
        "@type": "ContactPoint",
        email: "contact@questionbodh.com",
        contactType: "customer service",
      },
    },
  };

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-bg-body text-text-primary">
        {/* Breadcrumb */}
        <div className="border-b border-border-subtle bg-bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <Breadcrumb items={breadcrumbItems} />
          </div>
        </div>

        {/* Header */}
        <header className="border-b border-border-subtle bg-radial from-brand-navy-light/40 via-bg-body to-bg-body py-8 sm:py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-gold/10 text-brand-gold border border-brand-gold/30">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>About QuestionBodh</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              About Us
            </h1>
            <p className="text-text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
              QuestionBodh is India&apos;s growing question paper hub — built to help students find, practice, and master previous year exam papers across schools, boards, universities, and competitive examinations.
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-10">
          {/* Mission Section */}
          <section
            aria-labelledby="mission-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <Target className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="mission-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                Our Mission
              </h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
              <p>
                We believe every student deserves free and easy access to practice materials for their exams. Whether you&apos;re preparing for a Class 8 Science SA2 paper, a university semester examination, or a competitive entrance test — finding the right question papers should not be a struggle.
              </p>
              <p>
                QuestionBodh was created to solve this problem. We systematically collect, verify, and organize question papers from public examination boards, universities, and recognized educational institutions across India — and make them available in a clean, ad-supported, and always-free format.
              </p>
            </div>
          </section>

          {/* What We Do Section */}
          <section
            aria-labelledby="what-we-do-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="what-we-do-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                What We Do
              </h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
              <p>
                Our editorial team curates question papers across multiple categories — organized by class, subject, board, exam type, and year — so students can find exactly what they need in seconds.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4" />
                  <span>School Papers</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  SA1, SA2, FA, Annual, and model papers for Classes 6 through 12 across CBSE, ICSE, and State Boards.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                  <Target className="w-4 h-4" />
                  <span>Competitive Exams</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Previous year and model papers for Polytechnic, IIT entrance, scholarship tests, and talent search examinations.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                  <BookOpen className="w-4 h-4" />
                  <span>University Papers</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Semester exam papers from central and state universities including Tripura University, LPU, AMU, and Thiruvalluvar University.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>Practice Resources</span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Unseen poems with questions and answers, comprehension passages, and chapter-wise practice sets for Hindi, English, and regional languages.
                </p>
              </div>
            </div>
          </section>

          {/* Who We Serve Section */}
          <section
            aria-labelledby="who-we-serve-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <Users className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="who-we-serve-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                Who We Serve
              </h2>
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-text-secondary">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  <strong className="text-text-primary">School students (Classes 6–12)</strong> preparing for SA1, SA2, FA, annual, and board examinations across CBSE, ICSE, and State Boards.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  <strong className="text-text-primary">University students</strong> looking for previous semester question papers to prepare for end-term examinations.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  <strong className="text-text-primary">Competitive exam aspirants</strong> practicing for Polytechnic diploma, IIT entrance, and scholarship examinations.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  <strong className="text-text-primary">Teachers and educators</strong> who use previous year papers to design classroom tests and assess student readiness.
                </span>
              </li>
            </ul>
          </section>

          {/* Editorial Standards Section */}
          <section
            aria-labelledby="editorial-standards-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="editorial-standards-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                Editorial Standards
              </h2>
            </div>
            <div className="space-y-4 text-sm sm:text-base text-text-secondary leading-relaxed">
              <p>
                Every question paper published on QuestionBodh goes through a multi-step editorial review:
              </p>
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-text-secondary">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  <strong className="text-text-primary">Source verification:</strong> Papers are sourced from official examination board publications, university portals, and recognized educational institutions.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  <strong className="text-text-primary">Content accuracy check:</strong> Questions, marking schemes, and answer options are cross-verified against the original paper.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  <strong className="text-text-primary">Structured categorization:</strong> Papers are tagged by class, subject, board, exam type, year, and language for precise searchability.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  <strong className="text-text-primary">Ongoing updates:</strong> New papers are added as examination cycles complete and official results are published.
                </span>
              </li>
            </ul>
          </section>

          {/* Contact Section */}
          <section className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
            <div className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2 className="font-heading text-xl font-bold text-text-primary">
                Get in Touch
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Have questions, suggestions, or want to report an error in a question paper? Reach out to us at:
            </p>
            <a
              href="mailto:contact@questionbodh.com"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-gold/10 border border-brand-gold/30 text-brand-gold font-medium text-sm hover:bg-brand-gold/20 transition-colors duration-fast"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              contact@questionbodh.com
            </a>
            <p className="text-xs text-text-muted">
              You can also visit our{" "}
              <Link href="/contact" className="text-brand-gold hover:underline">
                Contact Us
              </Link>{" "}
              page for more details.
            </p>
          </section>
        </main>
      </div>
    </>
  );
}
