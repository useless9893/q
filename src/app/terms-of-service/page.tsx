import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  ShieldCheck,
  Scale,
  AlertTriangle,
  Mail,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/terms-of-service`;

export const metadata: Metadata = {
  title: "Terms of Service — QuestionBodh",
  description:
    "Read the Terms of Service for using QuestionBodh. Understand user responsibilities, permissible educational use of question papers, and liability disclaimers.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Terms of Service — QuestionBodh",
    description:
      "Read the Terms of Service for using QuestionBodh. Understand educational use rights and user responsibilities.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service — QuestionBodh",
    description:
      "Read the Terms of Service for using QuestionBodh. Understand educational use rights and user responsibilities.",
  },
};

export default function TermsOfServicePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl,
    name: "Terms of Service — QuestionBodh",
    description:
      "QuestionBodh Terms of Service governing the use of previous year exam papers, study materials, and website content.",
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
    { label: "Terms of Service", href: "/terms-of-service" },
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
              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
              <span>User Agreement</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              Terms of Service
            </h1>
            <p className="text-text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
              Last updated: September 2026. Please read these terms carefully before accessing or using QuestionBodh. By using our website, you agree to comply with these terms.
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
          {/* 1. Acceptance */}
          <section
            aria-labelledby="acceptance-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <h2
              id="acceptance-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
            >
              1. Acceptance of Terms
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              By accessing and using QuestionBodh (<span className="text-brand-gold font-medium">www.questionbodh.com</span>), you accept and agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, you must not use our website.
            </p>
          </section>

          {/* 2. Educational Purpose & Permitted Use */}
          <section
            aria-labelledby="purpose-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="purpose-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                2. Educational Purpose & Permitted Use
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              QuestionBodh is an educational repository providing previous year question papers, model papers, sample questions, and syllabus guides for students, educators, and candidates preparing for academic and competitive exams.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-text-secondary">
              <li>
                <strong className="text-text-primary">Personal & Non-Commercial Use:</strong> You may view, read, and reference question papers strictly for personal educational and study preparation purposes.
              </li>
              <li>
                <strong className="text-text-primary">Prohibited Resale:</strong> You may not sell, redistribute, license, or republish the content on any commercial platform or marketplace.
              </li>
              <li>
                <strong className="text-text-primary">Automated Scraping:</strong> You agree not to use automated bots, spiders, or scraping tools to bulk download or harvest material from QuestionBodh without prior written permission.
              </li>
            </ul>
          </section>

          {/* 3. Intellectual Property Rights */}
          <section
            aria-labelledby="ip-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="ip-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                3. Intellectual Property & Exam Content
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Previous year question papers, official exam prompts, and university syllabus documents published on this site remain the intellectual property and copyright of their respective boards, institutions, universities, and testing authorities (e.g., CBSE, State Boards, Universities).
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              These materials are organized and presented by QuestionBodh under fair-use principles solely for educational practice, non-profit academic reference, and study guidance. Original editorial commentary, formatting, website design, and curated summaries belong to QuestionBodh.
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              If any board, authority, or copyright owner has questions or objections regarding any specific document, please reach out directly to{" "}
              <a
                href="mailto:contact@questionbodh.com"
                className="text-brand-gold hover:underline font-medium"
              >
                contact@questionbodh.com
              </a>{" "}
              for immediate review.
            </p>
          </section>

          {/* 4. Disclaimer of Warranties */}
          <section
            aria-labelledby="disclaimer-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="disclaimer-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                4. Disclaimer of Warranties
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              All materials and information on QuestionBodh are provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind, either express or implied. While we strive for absolute accuracy in digitizing and cataloging papers, exam patterns and syllabi evolve frequently.
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Students and educators should always verify critical dates, official syllabus changes, and question patterns with the official notifications issued by their respective school boards, universities, or testing agencies.
            </p>
          </section>

          {/* 5. Limitation of Liability */}
          <section
            aria-labelledby="liability-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <h2
              id="liability-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
            >
              5. Limitation of Liability
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              In no event shall QuestionBodh, its creators, or affiliates be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use this site, or for errors, omissions, or delays in content.
            </p>
          </section>

          {/* 6. External Links & Advertisements */}
          <section
            aria-labelledby="external-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <h2
              id="external-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
            >
              6. External Links & Third-Party Advertising
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              QuestionBodh may display third-party advertisements (such as Google AdSense) and links to external websites. We do not endorse, control, or guarantee the content, accuracy, or privacy practices of third-party advertisers or external websites.
            </p>
          </section>

          {/* 7. Changes to Terms */}
          <section
            aria-labelledby="changes-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <h2
              id="changes-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
            >
              7. Modifications to the Terms
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              We reserve the right to revise or replace these Terms of Service at any time. Changes take effect immediately upon being posted on this page. Your continued use of the website following any changes signifies your acceptance of the revised terms.
            </p>
          </section>

          {/* 8. Contact Information */}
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
                8. Contact Information
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              If you have any questions regarding these Terms of Service, please contact us via email:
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
