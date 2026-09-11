import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  FileCheck,
  GraduationCap,
  Info,
  Mail,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/disclaimer`;

export const metadata: Metadata = {
  title: "Disclaimer — QuestionBodh",
  description:
    "QuestionBodh's Disclaimer. Important notice on educational use, non-affiliation with government boards or universities, and exam content accuracy.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Disclaimer — QuestionBodh",
    description:
      "QuestionBodh's Disclaimer regarding educational use and non-affiliation with exam authorities.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Disclaimer — QuestionBodh",
    description:
      "QuestionBodh's Disclaimer regarding educational use and non-affiliation with exam authorities.",
  },
};

export default function DisclaimerPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl,
    name: "Disclaimer — QuestionBodh",
    description:
      "QuestionBodh disclaimer concerning educational use, non-affiliation, and content accuracy.",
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
    { label: "Disclaimer", href: "/disclaimer" },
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
              <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Legal Disclaimers</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              Disclaimer
            </h1>
            <p className="text-text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
              Last updated: September 2026. Please read this disclaimer carefully before utilizing study materials, question papers, or syllabus guides on QuestionBodh.
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
          {/* Non-Affiliation Notice */}
          <section
            aria-labelledby="affiliation-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="affiliation-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                1. No Affiliation with Government Boards or Universities
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              QuestionBodh (<span className="text-brand-gold font-medium">www.questionbodh.com</span>) is an independent private educational portal. We are <strong className="text-text-primary">NOT affiliated, associated, authorized, endorsed by, or in any way officially connected</strong> with:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-text-secondary">
              <li>Central Board of Secondary Education (CBSE)</li>
              <li>National Council of Educational Research and Training (NCERT)</li>
              <li>State Education Boards (e.g., Andhra Pradesh, Telangana, West Bengal, Maharashtra, etc.)</li>
              <li>Any State, Central, or Private Universities (e.g., Tripura University, Lovely Professional University, etc.)</li>
              <li>Any examination conducting body, commission, or testing agency</li>
            </ul>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              All official names, exam titles, trademarks, and logos mentioned on this website belong to their respective statutory owners. Use of these names does not imply any affiliation with or endorsement by them.
            </p>
          </section>

          {/* Educational Purpose Only */}
          <section
            aria-labelledby="purpose-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <FileCheck className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="purpose-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                2. Educational & Informational Purpose Only
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              All content provided on QuestionBodh—including past year question papers, model papers, sample answers, unseen comprehension passages, and syllabus breakdowns—is published in good faith and solely for <strong className="text-text-primary">general educational reference, practice, and personal study preparation</strong>.
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              We do not guarantee that practicing these questions will result in specific marks or that similar questions will appear in upcoming official examinations. Previous year papers reflect past trends and are intended to assist students with self-assessment and time-management practice.
            </p>
          </section>

          {/* Accuracy & Verifications */}
          <section
            aria-labelledby="accuracy-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="accuracy-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                3. Accuracy of Information & Official Sources
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              While our editorial team makes diligent efforts to ensure that transcripts, questions, and solutions are accurate, typographical mistakes, omission of diagrams, or misinterpretations can occasionally occur.
            </p>
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200 space-y-2">
              <p className="text-sm font-semibold flex items-center gap-2">
                <Info className="w-4 h-4 text-amber-400" aria-hidden="true" />
                Student Advisory
              </p>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Students and parents are strongly advised to verify current exam schedules, official marking schemes, blueprints, and prescribed textbooks with official board circulars, school instructors, or accredited university authorities.
              </p>
            </div>
          </section>

          {/* Fair Use Policy */}
          <section
            aria-labelledby="fairuse-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <h2
              id="fairuse-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
            >
              4. Fair Use & Copyright Concerns
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              The question papers hosted or transcribed on QuestionBodh are collected from public student contributions, open university archives, and publicly conducted examinations under the &quot;Fair Use&quot; doctrine for academic study, research, and non-commercial educational instruction.
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              If you are a copyright holder or authorized representative of an institution and believe that any material on this platform infringes upon your copyright, please notify us with relevant proof at{" "}
              <a
                href="mailto:contact@questionbodh.com"
                className="text-brand-gold hover:underline font-medium"
              >
                contact@questionbodh.com
              </a>. We will review and take appropriate remedial action promptly.
            </p>
          </section>

          {/* Advertising & External Links */}
          <section
            aria-labelledby="ads-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <h2
              id="ads-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
            >
              5. Third-Party Advertisements & Links
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              QuestionBodh may contain links to external websites and display third-party advertisements delivered by Google AdSense and other ad networks. QuestionBodh does not verify, warrant, or assume responsibility for the accuracy, validity, reliability, or completeness of any information or products offered by third-party websites linked through our platform.
            </p>
          </section>

          {/* Contact Details */}
          <section
            aria-labelledby="contact-heading"
            className="p-6 sm:p-8 rounded-2xl bg-brand-navy-light/20 border border-brand-gold/20 space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="contact-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                6. Contact Us
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              For any clarification, content queries, or takedown requests regarding this Disclaimer, please write to:
            </p>
            <div className="pt-2">
              <a
                href="mailto:contact@questionbodh.com"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-navy hover:bg-brand-navy-light text-brand-gold font-semibold transition-colors border border-border-subtle text-sm sm:text-base"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                contact@questionbodh.com
              </a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
