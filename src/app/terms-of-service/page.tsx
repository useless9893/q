import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and Conditions governing the use of QuestionBodh educational materials and question papers.",
  alternates: { canonical: `${SITE_CONFIG.url}/terms-of-service` },
};

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article className="p-5 sm:p-8 md:p-10 rounded-2xl bg-bg-card border border-border-subtle shadow-md space-y-6 text-text-secondary leading-relaxed">
        <h1 className="text-3xl font-extrabold text-text-primary mb-2 font-heading">Terms of Service</h1>
        <p className="text-xs text-text-muted mb-6">Last Updated: November 8, 2026</p>

        <p>
          By accessing and using <strong className="text-text-primary">QuestionBodh</strong> (<a href={SITE_CONFIG.url} className="text-brand-gold hover:underline">{SITE_CONFIG.url}</a>), you agree to comply with and be bound by the following terms and conditions of use.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          1. Educational Use Only
        </h2>
        <p>
          All question papers, sample tests, preparation blueprints, and articles available on QuestionBodh are provided solely for non-commercial personal study, revision, and educational reference.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          2. Intellectual Property & Fair Use
        </h2>
        <p>
          Original examination papers remain the intellectual property of their respective educational boards (e.g., CBSE, ICSE, CISCE, State Boards). QuestionBodh curates, formats, and republishes these public exam records under the doctrine of Fair Use for educational instruction and student preparation.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          3. User Conduct
        </h2>
        <p>
          You agree not to use the website for any unlawful purpose, attempt to reverse-engineer or disrupt site infrastructure, or scrape materials for commercial redistribution without prior written consent.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          4. Limitation of Liability
        </h2>
        <p>
          While QuestionBodh strives to ensure all educational guides and question sets are accurate, we make no warranties regarding completeness or examination outcomes. Users are encouraged to cross-reference with official board publications.
        </p>
      </article>
    </div>
  );
}
