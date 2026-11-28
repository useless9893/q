import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Official educational disclaimer and non-affiliation notice for QuestionBodh.",
  alternates: { canonical: `${SITE_CONFIG.url}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article className="p-5 sm:p-8 md:p-10 rounded-2xl bg-bg-card border border-border-subtle shadow-md space-y-6 text-text-secondary leading-relaxed">
        <h1 className="text-3xl font-extrabold text-text-primary mb-2 font-heading">Disclaimer</h1>
        <p className="text-xs text-text-muted mb-6">Last Updated: November 8, 2026</p>

        <h2 className="text-xl font-bold text-text-primary pt-2">
          1. Non-Affiliation with Government Boards
        </h2>
        <p>
          <strong className="text-text-primary">QuestionBodh</strong> (<a href={SITE_CONFIG.url} className="text-brand-gold hover:underline">{SITE_CONFIG.url}</a>) is an independent private educational website. QuestionBodh is <strong className="text-text-primary">NOT affiliated, associated, authorized, endorsed by, or in any way officially connected</strong> with the Central Board of Secondary Education (CBSE), Council for the Indian School Certificate Examinations (CISCE), National Testing Agency (NTA), or any state examination board or university.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          2. Nature of Content
        </h2>
        <p>
          All question papers, model questions, sample answers, and syllabus blueprints provided on this website are compiled from publicly available educational archives, model releases, and student contributions solely for practice and revision.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          3. Accuracy & Verification
        </h2>
        <p>
          While every attempt is made to ensure that question paper transcripts and solutions are accurate, QuestionBodh cannot guarantee absolute freedom from typographical or academic errors. Students must always refer to the official websites and gazettes of their respective boards for official notifications, dates, and final syllabi.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          4. Advertising & External Links
        </h2>
        <p>
          QuestionBodh may display third-party advertisements served through Google AdSense. We do not endorse any specific third-party product or service advertised. Furthermore, external links to third-party domains are provided for convenience only; QuestionBodh holds no responsibility for third-party privacy practices or content.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          5. DMCA & Copyright Inquiries
        </h2>
        <p>
          If you are a copyright owner or an agent thereof and believe that any content hosted on QuestionBodh infringes upon your copyright, please submit a formal notification to our editorial team at{" "}
          <a href="mailto:questionbodh@gmail.com" className="text-brand-gold hover:underline font-medium">
            questionbodh@gmail.com
          </a>. We will promptly review and take appropriate action.
        </p>
      </article>
    </div>
  );
}
