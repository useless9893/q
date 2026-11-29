import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { Mail, Clock, MapPin, AlertCircle, FileCheck2, HelpCircle, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with QuestionBodh's academic editorial team. Submit error reports, contribute board question papers, or make institutional inquiries.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
    languages: {
      "en-IN": `${SITE_CONFIG.url}/contact`,
      "en": `${SITE_CONFIG.url}/contact`,
      "x-default": `${SITE_CONFIG.url}/contact`,
    },
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article className="p-5 sm:p-8 md:p-10 rounded-2xl bg-bg-card border border-border-subtle shadow-md space-y-8 text-text-secondary leading-relaxed">
        {/* Header Section */}
        <header className="space-y-3 pb-6 border-b border-border-subtle">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold bg-brand-navy-light text-brand-gold border border-border-subtle">
            <Mail className="w-3.5 h-3.5" />
            <span>Academic Support & Editorial Communication</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight font-outfit">
            Contact QuestionBodh
          </h1>
          <p className="text-sm sm:text-base text-text-muted">
            Have questions about our academic question papers, need clarification on a marking scheme, or want to submit an errata report? We are here to help.
          </p>
        </header>

        {/* Primary Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-brand-navy border border-border-subtle hover:border-brand-gold/40 transition-colors space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-navy-light text-brand-gold border border-border-subtle flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-text-primary text-base font-outfit">Email Support</h2>
              <p className="text-xs text-text-muted mt-0.5">General inquiries, feedback, and student queries</p>
            </div>
            <a
              href="mailto:questionbodh@gmail.com"
              className="text-xs sm:text-sm font-semibold text-brand-gold hover:text-brand-gold-light hover:underline block pt-1 break-all"
            >
              questionbodh@gmail.com
            </a>
            <p className="text-[11px] text-text-muted">Monitored daily by our academic curators.</p>
          </div>

          <div className="p-6 rounded-2xl bg-brand-navy border border-border-subtle hover:border-brand-gold/40 transition-colors space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-navy-light text-brand-gold border border-border-subtle flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-text-primary text-base font-outfit">Response Turnaround</h2>
              <p className="text-xs text-text-muted mt-0.5">Editorial desk operating hours</p>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-text-primary pt-1">
              24–48 Business Hours
            </p>
            <p className="text-[11px] text-text-muted">Monday to Saturday: 9:00 AM – 6:00 PM IST.</p>
          </div>

          <div className="p-6 rounded-2xl bg-brand-navy border border-border-subtle hover:border-brand-gold/40 transition-colors space-y-3 sm:col-span-2 lg:col-span-1">
            <div className="w-10 h-10 rounded-xl bg-brand-navy-light text-brand-gold border border-border-subtle flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-text-primary text-base font-outfit">Editorial Office</h2>
              <p className="text-xs text-text-muted mt-0.5">Digital Publishing Headquarters</p>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-text-primary pt-1">
              New Delhi, India
            </p>
            <p className="text-[11px] text-text-muted">Serving students across all Indian states and union territories.</p>
          </div>
        </div>

        {/* Detailed Errata Submission Protocol */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-brand-gold shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
              Academic Corrections & Errata Protocol
            </h2>
          </div>
          <p>
            At QuestionBodh, academic accuracy is our highest priority. Despite thorough multi-stage verification, differences between evolving textbook editions, official marking amendments, or typographical transcription errors may occasionally occur.
          </p>
          <p>
            We welcome corrections from teachers, school board examiners, subject specialists, and students. When submitting an academic errata report, please provide the following details to ensure rapid editorial review:
          </p>

          <div className="p-5 rounded-xl bg-brand-navy/60 border border-border-subtle space-y-2.5 text-xs sm:text-sm">
            <div className="flex items-start gap-2">
              <span className="font-bold text-brand-gold shrink-0">1.</span>
              <span><strong className="text-text-primary">Article / Guide URL:</strong> The exact web link of the question paper or revision hub on QuestionBodh.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-bold text-brand-gold shrink-0">2.</span>
              <span><strong className="text-text-primary">Exam Classification:</strong> Education board (e.g. CBSE, ICSE, UP Board), grade/class, subject, and examination year.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-bold text-brand-gold shrink-0">3.</span>
              <span><strong className="text-text-primary">Question Reference:</strong> Specific question number, section, or equation where the discrepancy exists.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-bold text-brand-gold shrink-0">4.</span>
              <span><strong className="text-text-primary">Correction & Reference Source:</strong> Your proposed correction accompanied by citation of the official board marking scheme, NCERT textbook edition, or official gazette circular.</span>
            </div>
          </div>

          <p className="text-xs text-text-muted">
            Please email your corrections to <a href="mailto:questionbodh@gmail.com" className="text-brand-gold hover:underline font-semibold">questionbodh@gmail.com</a> with the subject header <em>&quot;Academic Revision Request — [Subject & Class]&quot;</em>. Validated corrections are implemented across our web guides and downloadable PDFs within 72 hours.
          </p>
        </section>

        {/* Paper Contribution & Community Submissions */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <div className="flex items-center gap-2.5">
            <FileCheck2 className="w-5 h-5 text-brand-gold shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
              Contribute Official Question Papers & School Pre-Boards
            </h2>
          </div>
          <p>
            Are you a school principal, examination coordinator, or senior educator with access to official school pre-board question papers, regional board model sets, or previous year examinations that are not yet indexed on QuestionBodh?
          </p>
          <p>
            We invite educators and academic institutions to contribute authentic examination sets to help us expand our free national repository. Contributed papers must meet the following criteria:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li>The paper must be an authentic, publicly released examination paper or school model test.</li>
            <li>Scans must be clear, legible, and complete with all pages, diagrams, and question sets intact.</li>
            <li>Materials must not contain copyrighted commercial publisher content (e.g., proprietary question banks from commercial private test-prep companies).</li>
          </ul>
          <p className="text-xs text-text-muted">
            Contributors may choose to be acknowledged in the paper metadata or remain completely anonymous. Submissions should be emailed as high-resolution PDF attachments to <a href="mailto:questionbodh@gmail.com" className="text-brand-gold hover:underline">questionbodh@gmail.com</a>.
          </p>
        </section>

        {/* Support for Parents & Homeschoolers */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-brand-gold shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
              Support for Parents, Tutors & Homeschoolers
            </h2>
          </div>
          <p>
            Navigating changing board patterns (such as NEP 2020 competency-based questions, case-based questions, and assertion-reason formats) can be daunting for parents and private tutors guiding students at home.
          </p>
          <p>
            If you are assisting your child with exam preparation and need guidance on understanding official marking weightages, subject blueprint distributions, or locating syllabus-compliant revision resources, please reach out to our academic desk. Our curators are pleased to direct you toward verified public guidelines and free official syllabus circulars.
          </p>
        </section>

        {/* Copyright, Rights & Legal Communication */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
              Copyright, Licensing & DMCA Inquiries
            </h2>
          </div>
          <p>
            QuestionBodh curates and republishes past public examination papers under educational fair dealing doctrines (Section 52 of the Indian Copyright Act, 1957) for non-commercial student study and revision.
          </p>
          <p>
            If you are an official representative of an educational board or copyright owner and have inquiries regarding content attribution, licensing, or notice of copyright infringement, please submit a formal notification to our legal desk at <a href="mailto:questionbodh@gmail.com" className="text-brand-gold hover:underline">questionbodh@gmail.com</a> with the subject header <em>&quot;Copyright Inquiry / Notice&quot;</em>. All inquiries are acknowledged within two business days.
          </p>
        </section>

        {/* Frequently Asked Questions */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-brand-gold shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
              Frequently Asked Questions (FAQ)
            </h2>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-1.5">
              <h3 className="font-semibold text-text-primary text-sm font-outfit">
                Do you provide leaked or upcoming question papers?
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                <strong>No. Never.</strong> QuestionBodh strictly archives historical past-year examination papers, official board model papers, and public syllabus blueprints. We have zero tolerance for illegal paper leaks, fraudulent predictive scams, or academic malpractice. Any communication requesting upcoming or leaked papers will be ignored and reported.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-1.5">
              <h3 className="font-semibold text-text-primary text-sm font-outfit">
                Are downloads on QuestionBodh really 100% free?
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Yes. Every question paper PDF, syllabus breakdown, and study guide on QuestionBodh is accessible without payment, subscription, or registration. You can download papers directly to your phone or computer with a single click.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-1.5">
              <h3 className="font-semibold text-text-primary text-sm font-outfit">
                How can I request question papers for a board or subject not yet listed?
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                If you need question papers for a specific regional board, class, or elective subject that is not currently in our database, please send us an email specifying the board name, class, subject, and required academic years. Our curation team will prioritize sourcing and publishing the requested sets.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Navigation Links */}
        <footer className="pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="text-brand-gold hover:underline">
              About QuestionBodh
            </Link>
            <Link href="/disclaimer" className="text-text-muted hover:text-text-primary">
              Non-Affiliation Disclaimer
            </Link>
            <Link href="/privacy-policy" className="text-text-muted hover:text-text-primary">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-text-muted hover:text-text-primary">
              Terms of Service
            </Link>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-semibold text-brand-gold hover:text-brand-gold-light"
          >
            Browse Question Papers <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </footer>
      </article>
    </div>
  );
}
