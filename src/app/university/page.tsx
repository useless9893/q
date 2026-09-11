import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Sparkles,
  ArrowRight,
  GraduationCap,
  MapPin,
  Calendar,
  BookOpen,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { getAllUniversities } from "@/data/universities";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/university`;

export const metadata: Metadata = {
  title: "University Semester Question Papers & Model Sets | QuestionBodh",
  description:
    "Download university previous year question papers and semester end term examination sets for B.A, B.Sc, B.Com, and B.Tech across AMU, Tripura University, RTMNU Nagpur, LPU, and Thiruvalluvar University.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "University Semester Question Papers & Model Sets | QuestionBodh",
    description:
      "Access previous year semester question papers for central, state, and private universities across India.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "University Semester Question Papers & Model Sets | QuestionBodh",
    description:
      "Access previous year semester question papers for central and state universities in India.",
  },
};

export default function UniversityHubPage() {
  const universities = getAllUniversities();

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Universities", href: "/university" },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        url: pageUrl,
        name: "University Semester Examination Papers & Question Banks",
        description:
          "Comprehensive archive of past semester examination papers, CBCS syllabi, and model test sets from central and state universities across India.",
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
        },
        hasPart: universities.map((u) => ({
          "@type": "EducationalOrganization",
          name: u.name,
          url: `${SITE_CONFIG.url}/university/${u.slug}`,
          address: `${u.location.city}, ${u.location.state}`,
        })),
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
        {/* Breadcrumb Bar */}
        <div className="border-b border-border-subtle bg-bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <Breadcrumb items={breadcrumbItems} />
          </div>
        </div>

        {/* Hero Banner */}
        <header className="border-b border-border-subtle bg-radial from-brand-navy-light/50 via-bg-body to-bg-body py-10 sm:py-16 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-brand-gold/10 text-brand-gold border border-brand-gold/30">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Higher Education & Degree Exam Archives</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-brand-white leading-tight">
              University <span className="text-brand-gold">Semester Papers</span> & Model Sets
            </h1>

            <p className="text-text-secondary text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Find previous year semester question papers for undergraduate and postgraduate degrees under CBCS guidelines across central and state universities.
            </p>
          </div>
        </header>

        {/* Universities Grid */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border-subtle">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
                Universities & Academic Institutions
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-1">
                Browse semester papers for B.A, B.Sc, B.Com, B.Tech, and Entrance exams.
              </p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-navy-light text-brand-gold border border-border-subtle shrink-0">
              {universities.length} Universities Live
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {universities.map((university) => (
              <Link
                key={university.id}
                href={`/university/${university.slug}`}
                className="group p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold hover:shadow-glow transition-all duration-normal flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-navy-light/80 border border-border-subtle flex items-center justify-center text-brand-gold group-hover:scale-105 group-hover:border-brand-gold/50 transition-all">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <Badge variant="default">{university.universityType}</Badge>
                  </div>

                  <h3 className="font-heading text-lg sm:text-xl font-bold text-text-primary group-hover:text-brand-gold transition-colors leading-snug">
                    {university.name}
                  </h3>

                  <p className="text-xs text-text-secondary mt-2 line-clamp-2 leading-relaxed">
                    {university.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-border-subtle/60 space-y-1.5 text-xs text-text-muted">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>{university.location.city}, {university.location.state}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span className="truncate">Courses: {university.courses.slice(0, 3).join(", ")}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border-subtle flex items-center justify-between text-xs">
                  <span className="text-brand-gold font-semibold">Access Degree Papers</span>
                  <span className="inline-flex items-center gap-1 text-text-secondary group-hover:text-brand-gold group-hover:translate-x-1 transition-all">
                    View <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Academic Semester Study Advice */}
          <section className="mt-16 p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-brand-gold" />
              Guidelines for University End-Term Examination (ETE) Preparation
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-xs sm:text-sm text-text-secondary">
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">1. Recurring Unit Topics</strong>
                <p>University semester exams typically draw 50–60% of question concepts from the previous 4 examination cycles.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">2. Section-Wise Choice</strong>
                <p>Review paper patterns in advance to understand internal elective choices between Part A and Part B.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">3. Structured Answers</strong>
                <p>Format 10-mark and 16-mark long answers with labeled flowcharts, formulas, and structured paragraph subheads.</p>
              </div>
              <div className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-1.5">
                <strong className="text-text-primary block font-semibold">4. CBCS Syllabus Blueprint</strong>
                <p>Cross-reference your practice sets against the prescribed Choice Based Credit System (CBCS) curriculum.</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
