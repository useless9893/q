import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { FileText, Shield, CheckCircle, AlertCircle, Scale, Lock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and Conditions governing the use of QuestionBodh educational materials, question papers, downloads, and revision guides.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/terms-of-service`,
    languages: {
      "en-IN": `${SITE_CONFIG.url}/terms-of-service`,
      "en": `${SITE_CONFIG.url}/terms-of-service`,
      "x-default": `${SITE_CONFIG.url}/terms-of-service`,
    },
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article className="p-5 sm:p-8 md:p-10 rounded-2xl bg-bg-card border border-border-subtle shadow-md space-y-8 text-text-secondary leading-relaxed">
        {/* Header Section */}
        <header className="space-y-3 pb-6 border-b border-border-subtle">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold bg-brand-navy-light text-brand-gold border border-border-subtle">
            <FileText className="w-3.5 h-3.5" />
            <span>User Agreement & Conditions of Use</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight font-outfit">
            Terms of Service
          </h1>
          <p className="text-sm text-text-muted">
            Last Updated: November 29, 2026 • Please read these terms carefully before accessing or downloading materials from QuestionBodh.
          </p>
        </header>

        {/* Section 1: Acceptance */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-brand-gold shrink-0" />
            1. Acceptance of Terms & Scope of Agreement
          </h2>
          <p>
            Welcome to <strong className="text-text-primary">QuestionBodh</strong> (accessible at{" "}
            <a href={SITE_CONFIG.url} className="text-brand-gold hover:underline">
              {SITE_CONFIG.url}
            </a>
            ). By browsing, viewing, accessing, or downloading any question papers, syllabus blueprints, model solutions, or educational study guides from QuestionBodh, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service, along with our{" "}
            <Link href="/privacy-policy" className="text-brand-gold hover:underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/disclaimer" className="text-brand-gold hover:underline">
              Academic Disclaimer
            </Link>
            .
          </p>
          <p>
            If you do not agree with any part of these Terms of Service, you must discontinue your use of QuestionBodh immediately. These terms apply equally to students, parents, school educators, private tutors, and institutional visitors across all devices and access channels.
          </p>
        </section>

        {/* Section 2: Permitted Educational Use */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <CheckCircle className="w-5 h-5 text-brand-gold shrink-0" />
            2. Permitted Non-Commercial Educational License
          </h2>
          <p>
            QuestionBodh grants you a non-exclusive, non-transferable, revocable, and limited license to access, view, download, and print materials published on this website strictly for <strong className="text-text-primary">personal, non-commercial educational study, academic revision, and classroom instructional purposes</strong>.
          </p>
          <p>Under this educational license, you are expressly permitted to:</p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li>Download question paper PDFs to your personal computer, tablet, or smartphone for offline exam preparation.</li>
            <li>Print individual examination sets and model answers for self-testing, private study, or revision sessions.</li>
            <li>Use question papers and syllabus blueprints in school classrooms, tutoring groups, or academic institutions for non-commercial student assessment.</li>
            <li>Share links to QuestionBodh web pages with fellow students, study groups, and teachers.</li>
          </ul>
        </section>

        {/* Section 3: Prohibited Uses & Scraping */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-brand-gold shrink-0" />
            3. Prohibited Activities & Usage Restrictions
          </h2>
          <p>
            To protect our server infrastructure, safeguard educational integrity, and prevent exploitation of free academic resources, the following activities are strictly prohibited:
          </p>
          <div className="space-y-3 pt-1">
            <div className="p-3.5 rounded-xl bg-brand-navy border border-border-subtle text-xs sm:text-sm space-y-1">
              <h3 className="font-semibold text-text-primary">Commercial Exploitation & Resale</h3>
              <p className="text-text-muted leading-relaxed">
                You may not bundle, package, sell, sublicense, or monetize any question papers, marking guides, or study notes downloaded from QuestionBodh, nor incorporate them into commercial paid subscription test series without express written consent.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-brand-navy border border-border-subtle text-xs sm:text-sm space-y-1">
              <h3 className="font-semibold text-text-primary">Automated Scraping & Bot Harvesting</h3>
              <p className="text-text-muted leading-relaxed">
                You may not use spiders, web scrapers, crawler bots, automated extraction scripts, or automated PDF downloaders to bulk harvest content from QuestionBodh in a manner that degrades site performance or bypasses security rate limits.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-brand-navy border border-border-subtle text-xs sm:text-sm space-y-1">
              <h3 className="font-semibold text-text-primary">Plagiarism & Content Misattribution</h3>
              <p className="text-text-muted leading-relaxed">
                You may not copy, republish, or syndicate our proprietary editorial study guides, subject breakdowns, or commentary on other websites without proper canonical attribution and a visible hyperlink back to QuestionBodh.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-brand-navy border border-border-subtle text-xs sm:text-sm space-y-1">
              <h3 className="font-semibold text-text-primary">System Disruption & Malicious Conduct</h3>
              <p className="text-text-muted leading-relaxed">
                You may not attempt to probe, scan, or breach our server security, launch Denial of Service (DoS/DDoS) attacks, or inject malicious code, scripts, or corrupted files into our systems.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Academic Integrity */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            4. Academic Integrity & Examination Ethics
          </h2>
          <p>
            QuestionBodh is dedicated to authentic academic learning. All materials hosted on this website are designed to support honest, diligent preparation. Users agree not to utilize QuestionBodh materials, web portals, or mobile downloads for any form of academic malpractice, including:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li>Bringing unauthorized digital or physical printouts into active examination halls.</li>
            <li>Using model solutions during proctored online examinations where external reference is forbidden.</li>
            <li>Engaging in or promoting fraudulent examination leak schemes.</li>
          </ul>
        </section>

        {/* Section 5: Intellectual Property */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-brand-gold shrink-0" />
            5. Intellectual Property Rights & Ownership
          </h2>
          <p>
            The intellectual property architecture of QuestionBodh consists of two distinct categories:
          </p>
          <p>
            <strong className="text-text-primary">A. Historical Public Examination Papers:</strong> Official question papers issued by the Central Board of Secondary Education (CBSE), Council for the Indian School Certificate Examinations (CISCE), State Examination Boards, and public testing bodies remain the property of their respective statutory bodies. QuestionBodh hosts, transcribes, and organizes these historical documents under the educational fair dealing exemptions of Section 52(1)(h) of the Indian Copyright Act, 1957.
          </p>
          <p>
            <strong className="text-text-primary">B. Original Platform Content:</strong> The QuestionBodh name, logo, website layout, user interface design, CSS styling, underlying software code, custom analytical articles, syllabus revision breakdowns, and curated pedagogical guides are the proprietary intellectual property of QuestionBodh and Mohd Aftab, protected under Indian and international copyright and intellectual property laws.
          </p>
        </section>

        {/* Section 6: User Contributions */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            6. User Contributions, Errata Submissions & Feedback
          </h2>
          <p>
            When you submit feedback, suggestions, errata corrections, or academic papers through our contact forms or email, you grant QuestionBodh a perpetual, worldwide, non-exclusive, royalty-free, and irrevocable license to review, edit, transcribe, format, and publish such materials for non-commercial educational purposes.
          </p>
          <p>
            You warrant that any contributed paper or document is authentic, publicly available, and does not violate the intellectual property or confidentiality rights of any third party. QuestionBodh reserves the sole right to accept, edit, or reject any submitted paper or correction.
          </p>
        </section>

        {/* Section 7: Third-Party Advertising */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            7. Third-Party Advertisements & External Links
          </h2>
          <p>
            QuestionBodh displays third-party advertisements served through Google AdSense and third-party advertising partners to support our free operations. Your dealings with advertisers found on QuestionBodh, including payment for goods, tutoring services, or commercial courses, are solely between you and the respective advertiser.
          </p>
          <p>
            QuestionBodh does not endorse, guarantee, or assume liability for any product, service, or educational claim advertised by third parties. Furthermore, our website contains outbound links to official educational portals. We are not responsible for the privacy practices, content, or availability of external websites.
          </p>
        </section>

        {/* Section 8: Disclaimer of Warranties */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-brand-gold shrink-0" />
            8. Disclaimer of Warranties
          </h2>
          <p>
            QuestionBodh and all its contents, question papers, downloads, and revision guides are provided on an <strong className="text-text-primary">&quot;AS IS&quot; and &quot;AS AVAILABLE&quot;</strong> basis, without warranties of any kind, either express or implied.
          </p>
          <p>
            To the fullest extent permissible pursuant to applicable law, QuestionBodh disclaims all warranties, including but not limited to implied warranties of merchantability, fitness for a particular academic purpose, typographical accuracy, and non-infringement. We do not warrant that site functions will be uninterrupted or error-free, that defects will be corrected immediately, or that our servers are free of technical viruses or downtime.
          </p>
        </section>

        {/* Section 9: Limitation of Liability */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            9. Limitation of Legal Liability
          </h2>
          <p>
            Under no circumstances, including negligence, shall QuestionBodh, its founder Mohd Aftab, curators, or technical partners be liable for any direct, indirect, incidental, special, consequential, or punitive damages resulting from:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li>The use of or inability to use QuestionBodh educational materials or downloads.</li>
            <li>Any examination outcomes, test scores, grades, ranks, or academic evaluation results.</li>
            <li>Any discrepancies between model answers and official board evaluation schemes.</li>
            <li>Loss of data, server connection interruptions, or unauthorized access to user communications.</li>
          </ul>
        </section>

        {/* Section 10: Service Modifications */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            10. Modifications to Service & Terms
          </h2>
          <p>
            QuestionBodh reserves the right to modify, suspend, or discontinue any feature, subject guide, or paper archive at any time without prior notice. We may also revise these Terms of Service periodically. Your continued use of the website following any posted modifications constitutes your binding acceptance of the updated terms.
          </p>
        </section>

        {/* Section 11: Governing Law & Jurisdiction */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            11. Governing Law & Dispute Resolution
          </h2>
          <p>
            These Terms of Service shall be governed by, construed, and enforced in accordance with the substantive laws of India. Any legal dispute, controversy, or claim arising out of or relating to these terms or your use of QuestionBodh shall be subject to the exclusive jurisdiction of the competent courts situated in <strong className="text-text-primary">New Delhi, India</strong>.
          </p>
          <p>
            Before initiating any formal legal dispute, parties agree to first attempt to resolve all concerns amicably through informal good-faith notification by writing to our legal desk at <a href="mailto:questionbodh@gmail.com" className="text-brand-gold hover:underline">questionbodh@gmail.com</a>.
          </p>
        </section>

        {/* Footer Navigation */}
        <footer className="pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="text-brand-gold hover:underline">
              About QuestionBodh
            </Link>
            <Link href="/contact" className="text-text-muted hover:text-text-primary">
              Contact Desk
            </Link>
            <Link href="/privacy-policy" className="text-text-muted hover:text-text-primary">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="text-text-muted hover:text-text-primary">
              Disclaimer
            </Link>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-semibold text-brand-gold hover:text-brand-gold-light"
          >
            Explore Question Papers <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </footer>
      </article>
    </div>
  );
}
