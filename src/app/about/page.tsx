import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about QuestionBodh, our academic mission, and lead curator Mohd Aftab.",
  alternates: { canonical: `${SITE_CONFIG.url}/about` },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article className="p-5 sm:p-8 md:p-10 rounded-2xl bg-bg-card border border-border-subtle shadow-md space-y-6 text-text-secondary leading-relaxed">
        <h1 className="text-3xl font-extrabold text-text-primary mb-2 font-heading">About QuestionBodh</h1>
        <p className="text-xs text-text-muted mb-6">Empowering Students Through Open Academic Resources</p>

        <p>
          Welcome to <strong className="text-text-primary">QuestionBodh</strong>, a dedicated educational platform established to provide students, educators, and lifelong learners with reliable, high-quality question papers, syllabus blueprints, and model exam solutions.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          Our Mission
        </h2>
        <p>
          Examinations can be stressful, particularly when authentic previous year question papers and marking schemes are scattered across fragmented or ad-cluttered platforms. QuestionBodh solves this challenge by organizing verified examination papers across CBSE, ICSE, and state boards into structured study guides with clear, step-by-step preparation tips and instant PDF downloads.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          Editorial Standards & Academic Verification
        </h2>
        <p>
          Every article and question paper featured on QuestionBodh undergoes rigorous review:
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li><strong className="text-text-primary">Syllabus Alignment:</strong> Each paper is matched to the official education board blueprint.</li>
          <li><strong className="text-text-primary">Authentic Sourcing:</strong> Question archives are cross-verified with official board publications.</li>
          <li><strong className="text-text-primary">Zero Cost Access:</strong> All model questions and educational downloads are 100% free with no paywalls or mandatory sign-ups.</li>
        </ul>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          Editorial Leadership
        </h2>
        <p>
          QuestionBodh is led by <strong className="text-text-primary">Mohd Aftab</strong>, Founder & Lead Academic Curator. With extensive experience in academic content curation, Aftab oversees the pedagogical integrity of all materials published on QuestionBodh.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          Get In Touch
        </h2>
        <p>
          We continually welcome feedback from teachers, school administrators, and students. If you have suggestions or wish to contribute official model papers, visit our <Link href="/contact" className="text-brand-gold hover:underline">Contact page</Link> or email us at <a href="mailto:questionbodh@gmail.com" className="text-brand-gold hover:underline">questionbodh@gmail.com</a>.
        </p>
      </article>
    </div>
  );
}
