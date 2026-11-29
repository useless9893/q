import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { BookOpen, ShieldCheck, Award, Users, CheckCircle2, FileText, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about QuestionBodh, our academic mission, curriculum standards, and editorial leadership under Mohd Aftab. Providing free, verified question papers across India.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
    languages: {
      "en-IN": `${SITE_CONFIG.url}/about`,
      "en": `${SITE_CONFIG.url}/about`,
      "x-default": `${SITE_CONFIG.url}/about`,
    },
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article className="p-5 sm:p-8 md:p-10 rounded-2xl bg-bg-card border border-border-subtle shadow-md space-y-8 text-text-secondary leading-relaxed">
        {/* Header Section */}
        <header className="space-y-3 pb-6 border-b border-border-subtle">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold bg-brand-navy-light text-brand-gold border border-border-subtle">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Academic Mission & Governance</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight font-outfit">
            About QuestionBodh
          </h1>
          <p className="text-sm sm:text-base text-text-muted">
            Democratizing secondary, higher-secondary, and board examination resources across India through authentic, verified, and open academic archives.
          </p>
        </header>

        {/* Core Vision & Purpose */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <Award className="w-5 h-5 text-brand-gold shrink-0" />
            Our Academic Purpose
          </h2>
          <p>
            Founded by <strong className="text-text-primary">Mohd Aftab</strong> in New Delhi, <strong className="text-text-primary">QuestionBodh</strong> was established to solve a persistent educational challenge faced by millions of Indian students each academic session: the difficulty of accessing authentic, high-quality, and organized previous year question papers (PYQs) and official marking schemes without encountering aggressive paywalls, mandatory phone registrations, or spam-laden ad portals.
          </p>
          <p>
            Board examinations represent critical developmental milestones in a student&apos;s academic journey, determining pathways to higher secondary streams, university admissions, and professional disciplines. Despite the public nature of board examinations, historical examination papers and syllabus blueprints remain fragmented across unindexed forums, low-resolution photocopies, and commercial prep books with inflated prices.
          </p>
          <p>
            QuestionBodh acts as a centralized, non-commercial digital study repository. We archive, transcribe, cross-reference, and publish previous years&apos; question papers, official sample question papers (SQPs), syllabus breakdowns, and step-by-step marking schemes across major national and state educational boards in India. Every resource published on this platform is completely open and free of charge.
          </p>
        </section>

        {/* The Problem We Solve */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            The Challenges Students Face — And How QuestionBodh Solves Them
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-2">
              <h3 className="font-semibold text-text-primary text-sm font-outfit">Fragmented Archives</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Exam archives are scattered across multiple regional portals, dead links, and unorganized forums. QuestionBodh indexes papers by board, year, subject, and class in one searchable repository.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-2">
              <h3 className="font-semibold text-text-primary text-sm font-outfit">Unverified Solutions</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Unofficial answer keys floating online frequently contain factual errors and misleading marking criteria. Our curators match every solution to the official board-issued marking scheme.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-2">
              <h3 className="font-semibold text-text-primary text-sm font-outfit">Predatory Subscriptions</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Many platforms lock basic PDF downloads behind paid subscriptions or intrusive data-harvesting forms. QuestionBodh provides instant, zero-friction, one-click PDF downloads.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-2">
              <h3 className="font-semibold text-text-primary text-sm font-outfit">Poor Formatting & illegibility</h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Blurry scans and low-contrast mobile photos cause eye strain and misread equations. We standardize all exam transcripts with high-clarity typography and structured tables.
              </p>
            </div>
          </div>
        </section>

        {/* Editorial Standards & Verification Methodology */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0" />
            Editorial Standards & Academic Verification Workflow
          </h2>
          <p>
            To guarantee pedagogical reliability, every article, guide, and question paper published on QuestionBodh undergoes a strict three-tier verification protocol before being made publicly accessible:
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-brand-navy/60 border border-border-subtle">
              <div className="w-6 h-6 rounded-full bg-brand-navy-light text-brand-gold border border-border-subtle flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                1
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-text-primary text-sm font-outfit">Authentic Board Sourcing & Primary Verification</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Question papers are collected directly from official board gazettes, certified school archives, and verified academic repositories. We cross-verify paper codes, subject codes (such as AI 417, Mathematics 041, Social Science 087), and session dates to eliminate counterfeit or mislabeled examination sets.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-brand-navy/60 border border-border-subtle">
              <div className="w-6 h-6 rounded-full bg-brand-navy-light text-brand-gold border border-border-subtle flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                2
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-text-primary text-sm font-outfit">Curriculum Alignment & NEP 2020 Compliance</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  As educational boards update syllabi in accordance with the National Education Policy (NEP 2020) and National Curriculum Framework (NCF), obsolete topics are identified. Our revision guides highlight syllabus changes, marks distributions, and newly introduced competency-based question patterns.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-brand-navy/60 border border-border-subtle">
              <div className="w-6 h-6 rounded-full bg-brand-navy-light text-brand-gold border border-border-subtle flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                3
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-text-primary text-sm font-outfit">Step-by-Step Marking Scheme Integration</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Examiners award marks based on specific step criteria, formula applications, and labelled diagrams. Rather than providing generic answers, our revision hubs incorporate the official marking breakdown so students learn how to structure high-scoring answers within official word limits.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum & Boards Covered */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            Educational Boards and Curricula We Archive
          </h2>
          <p>
            QuestionBodh supports learners preparing across multiple educational authorities throughout India, covering middle school, secondary (Class 9 & 10), higher secondary (Class 11 & 12), and foundational teacher eligibility tests:
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span><strong className="text-text-primary">Central Board of Secondary Education (CBSE):</strong> Core subjects (Mathematics Standard & Basic, Science, Social Science, English, Hindi A & B) alongside modern vocational subjects including Artificial Intelligence (Code 417) and Information Technology (Code 402).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span><strong className="text-text-primary">Council for the Indian School Certificate Examinations (CISCE / ICSE):</strong> Class 8 and Class 10 ICSE preparatory papers across Biology, Chemistry, Physics, and English Language.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span><strong className="text-text-primary">State Education Boards:</strong> Official model and past papers from Uttar Pradesh Board (UPMSP High School), Bihar School Examination Board (BSEB Matric & Inter), West Bengal Board (WBBSE Madhyamik), Haryana Board (HBSE), Himachal Pradesh Board (HPBOSE), and Odisha Board (BSE Odisha).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span><strong className="text-text-primary">Teacher Eligibility & Competitive Foundations:</strong> Central Teacher Eligibility Test (CTET Paper 1 & 2), Kerala TET (KTET), and state public service foundational question sets.</span>
            </li>
          </ul>
        </section>

        {/* Editorial Leadership (E-E-A-T) */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <Users className="w-5 h-5 text-brand-gold shrink-0" />
            Editorial Leadership & Governance
          </h2>
          <div className="p-5 rounded-xl bg-brand-navy border border-border-subtle space-y-3">
            <div>
              <h3 className="text-lg font-bold text-text-primary font-outfit">Mohd Aftab</h3>
              <p className="text-xs text-brand-gold font-medium">Founder & Lead Academic Curator</p>
            </div>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              Mohd Aftab leads the editorial direction, content architecture, and pedagogical standards of QuestionBodh. With over six years of experience in academic research, educational publishing, and digital curriculum design, Aftab oversees the verification of all examination papers, model blueprints, and marking schemes hosted on the platform.
            </p>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              Under his guidance, QuestionBodh adheres to strict academic ethics: we do not publish speculative &quot;leaked&quot; questions, commercial coaching endorsements, or clickbait exam rumours. Our objective remains steadfastly focused on verifiable, authentic study documentation that aids real student understanding and long-term academic excellence.
            </p>
          </div>
        </section>

        {/* Open Access Commitment & Fair Use */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            Open Access Commitment & Fair Dealing
          </h2>
          <p>
            QuestionBodh operates in strict alignment with educational fair use principles as recognized under Section 52(1)(h) of the Indian Copyright Act, 1957, which provides for the fair dealing with work for the purpose of research, private study, review, and reproduction in question papers and model answers.
          </p>
          <p>
            Original examination papers remain the intellectual property of their respective issuing boards (CBSE, ICSE, and State Boards). QuestionBodh does not claim ownership of historical state-issued question papers; rather, we curate, transcribe, annotate, and organize these public educational documents to assist students in their exam preparation.
          </p>
          <p>
            All study guides, revision hubs, and question paper downloads on QuestionBodh are provided 100% free of charge. We believe that access to authentic academic practice material should be a fundamental educational right, not a paid privilege.
          </p>
        </section>

        {/* Contact & Community Involvement */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            Collaborate With Us & Report Academic Errata
          </h2>
          <p>
            QuestionBodh thrives through collaborative engagement with teachers, school principals, academic tutors, and dedicated students. If you notice a typographical discrepancy in an answer scheme, wish to contribute an official board model paper from your school district, or have recommendations to improve our revision blueprints, our editorial team welcomes your message.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-gold text-text-on-gold font-semibold text-xs hover:bg-brand-gold-light transition-colors shadow-sm"
            >
              Contact Our Editorial Team <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/disclaimer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border-default bg-brand-navy hover:border-brand-gold text-text-primary text-xs font-medium transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-brand-gold" /> Read Non-Affiliation Disclaimer
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
}
