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
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${pageUrl}#about`,
        name: "About QuestionBodh",
        description:
          "Learn about QuestionBodh and its founder Mohd Aftab — India's growing question paper hub for school, board, university, and competitive exam preparation.",
        url: pageUrl,
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
          contactPoint: {
            "@type": "ContactPoint",
            email: "contact@questionbodh.com",
            contactType: "customer service",
          },
        },
      },
      {
        "@type": "Person",
        "@id": `${pageUrl}#author`,
        name: "Mohd Aftab",
        jobTitle: "Founder & Lead Academic Curator",
        url: `${pageUrl}#mohd-aftab`,
        image: `${SITE_CONFIG.url}/founder.webp`,
        description:
          "Founder and Lead Academic Curator of QuestionBodh. Leads the academic research, curriculum alignment, and transcription verification for school, state board, and competitive exam question papers.",
        worksFor: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        sameAs: [
          SITE_CONFIG.links.twitter,
          SITE_CONFIG.links.github,
        ],
      },
    ],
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

          {/* Academic Leadership & Editorial Team (E-E-A-T) */}
          <section
            id="mohd-aftab"
            aria-labelledby="leadership-heading"
            className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-bg-card via-brand-navy-light/40 to-bg-card border border-brand-gold/30 space-y-6 shadow-lg"
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="leadership-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                Academic Leadership & Editorial Team
              </h2>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 pt-2">
              {/* Founder Avatar */}
              <div className="relative shrink-0">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-brand-gold/40 shadow-glow bg-brand-navy p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/founder.webp"
                    alt="Mohd Aftab — Founder & Lead Academic Curator of QuestionBodh"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover rounded-xl"
                    loading="lazy"
                  />
                </div>
                <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-gold text-brand-navy border border-white/20 shadow-sm">
                  Founder
                </span>
              </div>

              {/* Bio Details */}
              <div className="space-y-3 text-center md:text-left flex-1">
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-brand-white">
                    Mohd Aftab
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-brand-gold">
                    Founder & Lead Academic Curator • QuestionBodh
                  </p>
                </div>

                <p className="text-sm text-text-secondary leading-relaxed">
                  Mohd Aftab leads the academic curation, blueprint transcription, and curriculum verification at QuestionBodh. With a steadfast commitment to democratic education, he created QuestionBodh to bridge the resource divide for millions of students preparing for State Boards (BSEB, UPMSP, WBBSE), Central Boards, and competitive exams across India.
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1 text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-brand-navy-light/80 text-brand-gold border border-brand-gold/30 font-medium">
                    Verified Academic Curator
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-brand-navy-light/80 text-text-secondary border border-border-subtle font-medium">
                    Curriculum Architecture
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-brand-navy-light/80 text-text-secondary border border-border-subtle font-medium">
                    Open Educational Resources (OER)
                  </span>
                </div>
              </div>
            </div>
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
