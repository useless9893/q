import { getPostSummaries } from "@/lib/blog";
import ArticleDirectory from "./ArticleDirectory";
import Link from "next/link";
import { BookOpen, CheckCircle2, HelpCircle, Layers, ArrowRight } from "lucide-react";

export default function HomePage() {
  const posts = getPostSummaries();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-4 pb-8 sm:pb-10 border-b border-border-subtle">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold bg-brand-navy-light text-brand-gold border border-border-subtle">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Verified Academic Repository</span>
        </div>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight max-w-3xl mx-auto leading-tight font-outfit">
          Board Question Papers & Study Guides
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
          Authentic syllabus blueprints, step-by-step marking schemes, and free downloadable PDF question papers for CBSE, ICSE, and Indian State Boards.
        </p>
      </section>

      {/* Directory Section */}
      <section>
        <ArticleDirectory initialPosts={posts} />
      </section>

      {/* Educational Guide: Why Previous Year Papers Matter */}
      <section className="pt-8 border-t border-border-subtle space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
            Pedagogical Preparation Strategy
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary font-outfit">
            Mastering Board Examinations Through Strategic Paper Practice
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Secondary and higher secondary board examinations test both factual recall and the structural discipline required to present answers according to official evaluation rubrics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-navy-light border border-border-subtle flex items-center justify-center text-brand-gold">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-text-primary text-base font-outfit">
              1. Blueprint & Marks Weightage
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              Every board question paper follows an official curriculum blueprint. By analyzing previous year question papers, students identify high-yield chapters, section-wise mark distributions, and the balance between objective MCQs, short answers, and long analytical questions.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-navy-light border border-border-subtle flex items-center justify-center text-brand-gold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-text-primary text-base font-outfit">
              2. Official Marking Schemes
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              Board examiners allocate marks for specific steps, formulas, and keyword definitions rather than general length. Practising with QuestionBodh&apos;s verified step-by-step solutions trains students to structure answers for maximum score efficiency within official word limits.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle space-y-3">
            <div className="w-10 h-10 rounded-xl bg-brand-navy-light border border-border-subtle flex items-center justify-center text-brand-gold">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-text-primary text-base font-outfit">
              3. Exam Hall Time Management
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              Solving past papers under timed, three-hour simulated examination conditions builds cognitive endurance and eliminates hall anxiety. Students learn to allocate time systematically: banking quick objective marks early and saving adequate time for multi-step problems.
            </p>
          </div>
        </div>

        {/* 4-Step Examination Strategy Walkthrough */}
        <div className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-6">
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-bold text-text-primary font-outfit">
              Four-Phase Revision Methodology for Maximum Score Retention
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              Top rankers and experienced board evaluators recommend structuring your final 60-day revision using this cyclical four-step process:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-1.5">
              <span className="text-xs font-bold text-brand-gold">Step 1 • Diagnostics</span>
              <h4 className="font-semibold text-text-primary text-sm font-outfit">Untimed Diagnostic Solve</h4>
              <p className="text-xs text-text-muted leading-relaxed">
                Attempt a previous year paper without a timer to identify conceptual blind spots, forgotten formulas, and unfamiliar question patterns.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-1.5">
              <span className="text-xs font-bold text-brand-gold">Step 2 • Rubric Analysis</span>
              <h4 className="font-semibold text-text-primary text-sm font-outfit">Marking Scheme Comparison</h4>
              <p className="text-xs text-text-muted leading-relaxed">
                Compare your drafted answers side-by-side with official marking schemes to pinpoint missed step marks, incomplete labels, or missing keywords.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-1.5">
              <span className="text-xs font-bold text-brand-gold">Step 3 • Simulation</span>
              <h4 className="font-semibold text-text-primary text-sm font-outfit">Timed 3-Hour Simulation</h4>
              <p className="text-xs text-text-muted leading-relaxed">
                Solve a full question paper under strict exam hall conditions (10:30 AM to 1:30 PM) to calibrate pacing and master the 15-minute reading window.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle space-y-1.5">
              <span className="text-xs font-bold text-brand-gold">Step 4 • Consolidation</span>
              <h4 className="font-semibold text-text-primary text-sm font-outfit">Error Ledger Review</h4>
              <p className="text-xs text-text-muted leading-relaxed">
                Maintain an errata notebook of repeated mistakes and revise high-weightage topics 48 hours before entering the examination hall.
              </p>
            </div>
          </div>
        </div>

        {/* Boards Overview */}
        <div className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4">
          <h3 className="text-lg sm:text-xl font-bold text-text-primary font-outfit">
            Comprehensive Curriculum & Board Coverage
          </h3>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            QuestionBodh archives verified previous years&apos; question papers and model test sets across major Indian educational boards, helping students from all backgrounds access high-quality revision tools without paywalls:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-brand-navy border border-border-subtle">
              <strong className="text-text-primary block font-semibold mb-1">CBSE Board</strong>
              <span className="text-text-muted">Class 6–10 Core Subjects & Vocational (AI 417, IT 402)</span>
            </div>
            <div className="p-3 rounded-xl bg-brand-navy border border-border-subtle">
              <strong className="text-text-primary block font-semibold mb-1">ICSE / CISCE</strong>
              <span className="text-text-muted">Class 8 & 10 Science, Mathematics & Language Sets</span>
            </div>
            <div className="p-3 rounded-xl bg-brand-navy border border-border-subtle">
              <strong className="text-text-primary block font-semibold mb-1">State Boards</strong>
              <span className="text-text-muted">UPMSP, BSEB Matric, WBBSE Madhyamik & BSE Odisha</span>
            </div>
            <div className="p-3 rounded-xl bg-brand-navy border border-border-subtle">
              <strong className="text-text-primary block font-semibold mb-1">Teacher Eligibility</strong>
              <span className="text-text-muted">CTET Paper 1 & 2, State TETs & Teacher Qualifying Sets</span>
            </div>
          </div>
        </div>

        {/* Home FAQ Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-brand-gold shrink-0" />
            <h3 className="text-xl font-bold text-text-primary font-outfit">
              Frequently Asked Questions for Exam Candidates
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-bg-card border border-border-subtle space-y-1.5">
              <h4 className="font-semibold text-text-primary text-sm font-outfit">
                Are question paper downloads completely free?
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                Yes. Every question paper PDF and revision blueprint on QuestionBodh is 100% free with instant, direct downloads. No subscription, account creation, or payment is required.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-bg-card border border-border-subtle space-y-1.5">
              <h4 className="font-semibold text-text-primary text-sm font-outfit">
                How often are new examination papers added?
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                Our academic curation desk updates the repository continuously as education boards publish official model papers, half-yearly sets, pre-boards, and annual papers throughout the academic session.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-bg-card border border-border-subtle space-y-1.5">
              <h4 className="font-semibold text-text-primary text-sm font-outfit">
                How are the model answers verified?
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                Every study guide is systematically cross-referenced against the official board-issued marking scheme and verified by experienced secondary school teachers to ensure 100% curriculum accuracy.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-bg-card border border-border-subtle space-y-1.5">
              <h4 className="font-semibold text-text-primary text-sm font-outfit">
                Can I request papers for a specific board or subject?
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                Yes. If you need past examination sets for a specific state board or elective subject not yet indexed, submit your request through our{" "}
                <Link href="/contact" className="text-brand-gold hover:underline">
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Quick Links Banner */}
        <div className="p-6 rounded-2xl bg-brand-navy border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-bold text-text-primary text-base font-outfit">
              Looking for Academic Support or Need to Report an Error?
            </h4>
            <p className="text-xs text-text-muted">
              Connect with our editorial curator Mohd Aftab and the QuestionBodh academic team.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-gold hover:bg-brand-gold-light text-text-on-gold font-semibold text-xs transition-colors shrink-0"
          >
            Learn About Our Mission <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
