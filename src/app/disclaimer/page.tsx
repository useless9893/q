import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { AlertTriangle, ShieldCheck, Scale, ExternalLink, HelpCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Official educational disclaimer, non-affiliation notice, and fair use policy for QuestionBodh. We are an independent academic study repository.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/disclaimer`,
    languages: {
      "en-IN": `${SITE_CONFIG.url}/disclaimer`,
      "en": `${SITE_CONFIG.url}/disclaimer`,
      "x-default": `${SITE_CONFIG.url}/disclaimer`,
    },
  },
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article className="p-5 sm:p-8 md:p-10 rounded-2xl bg-bg-card border border-border-subtle shadow-md space-y-8 text-text-secondary leading-relaxed">
        {/* Header */}
        <header className="space-y-3 pb-6 border-b border-border-subtle">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold bg-brand-navy-light text-brand-gold border border-border-subtle">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Legal Notice & Academic Terms</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight font-outfit">
            Academic & Legal Disclaimer
          </h1>
          <p className="text-sm text-text-muted">
            Last Updated: November 29, 2026 • Please read this notice carefully before using QuestionBodh.
          </p>
        </header>

        {/* Section 1: Non-Affiliation */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0" />
            1. Non-Affiliation with Government Education Boards
          </h2>
          <p>
            <strong className="text-text-primary">QuestionBodh</strong> (accessible at{" "}
            <a href={SITE_CONFIG.url} className="text-brand-gold hover:underline">
              {SITE_CONFIG.url}
            </a>
            ) is an independent, non-governmental, and privately operated digital educational archive.
          </p>
          <p>
            QuestionBodh is <strong className="text-text-primary">NOT affiliated, associated, authorized, endorsed by, or in any official way connected</strong> with any central or state educational board, government ministry, examination authority, or public university. This non-affiliation policy explicitly applies to, but is not limited to:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li><strong className="text-text-primary">Central Board of Secondary Education (CBSE)</strong>, New Delhi</li>
            <li><strong className="text-text-primary">Council for the Indian School Certificate Examinations (CISCE / ICSE / ISC)</strong>, New Delhi</li>
            <li><strong className="text-text-primary">National Testing Agency (NTA)</strong>, Department of Higher Education</li>
            <li><strong className="text-text-primary">Uttar Pradesh Madhyamik Shiksha Parishad (UPMSP)</strong>, Prayagraj</li>
            <li><strong className="text-text-primary">Bihar School Examination Board (BSEB)</strong>, Patna</li>
            <li><strong className="text-text-primary">West Bengal Board of Secondary Education (WBBSE)</strong>, Kolkata</li>
            <li><strong className="text-text-primary">Board of School Education Haryana (HBSE)</strong>, Bhiwani</li>
            <li><strong className="text-text-primary">Himachal Pradesh Board of School Education (HPBOSE)</strong>, Dharamshala</li>
            <li><strong className="text-text-primary">Board of Secondary Education Odisha (BSE Odisha)</strong>, Cuttack</li>
            <li>Any other national, state, or regional school board across India.</li>
          </ul>
          <p className="text-xs text-text-muted">
            All trademarks, logos, acronyms, and board emblems (e.g., &quot;CBSE&quot;, &quot;ICSE&quot;, &quot;UP Board&quot;, &quot;BSEB&quot;) mentioned on this website belong strictly to their respective statutory owners. Their use on QuestionBodh is purely for descriptive, nominative identification of curriculum subjects and exam papers, which constitutes nominative fair use under applicable law.
          </p>
        </section>

        {/* Section 2: Nature of Content */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            2. Nature of Educational Content & Non-Guarantee of Results
          </h2>
          <p>
            All question papers, sample tests, solved model answers, syllabus blueprints, and revision guides provided on QuestionBodh are compiled strictly for <strong className="text-text-primary">private study, non-commercial research, academic revision, and pedagogical reference</strong>.
          </p>
          <p>
            While practising previous year question papers is widely recognized by educators as an effective revision technique, QuestionBodh makes <strong className="text-text-primary">no guarantee, representation, or warranty</strong> that:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li>Any specific questions, patterns, or formulas published on this website will appear in any future examination.</li>
            <li>Using our study guides will guarantee a passing grade, specific percentile, rank, or university admission.</li>
            <li>Model solutions represent the only acceptable answers recognized by board evaluators, who may employ alternative grading schemes or marking variations.</li>
          </ul>
          <p className="text-xs text-text-muted">
            Students are strongly encouraged to consult their school teachers, subject instructors, and official NCERT / SCERT prescribed textbooks alongside our revision materials.
          </p>
        </section>

        {/* Section 3: Prohibition of Paper Leaks */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            3. Strict Prohibition & Disavowal of Examination Leaks
          </h2>
          <p>
            QuestionBodh operates in uncompromising compliance with the Public Examinations (Prevention of Unfair Means) Act and all applicable Indian penal and educational regulations.
          </p>
          <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle text-xs sm:text-sm space-y-2">
            <p className="font-semibold text-text-primary">
              We do NOT possess, solicit, distribute, host, or link to upcoming, confidential, or &quot;leaked&quot; examination papers.
            </p>
            <p className="text-text-muted leading-relaxed">
              Every examination paper on this website represents a historical document that has already been administered, evaluated, and publicly concluded, or an officially released Sample Question Paper (SQP) published by education boards for open student practice. Any message or comment attempting to purchase, sell, or trade unauthorized examination papers will be blocked and forwarded to cybercrime authorities.
            </p>
          </div>
        </section>

        {/* Section 4: Accuracy & Syllabus Changes */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            4. Syllabus Amendments & Academic Verification
          </h2>
          <p>
            Educational boards periodically rationalize syllabi, reallocate mark weightages, update textbook editions, or revise competency question patterns (such as case-based and assertion-reason questions introduced under NEP 2020).
          </p>
          <p>
            While our academic curators diligently verify all question papers against current curriculum releases, QuestionBodh does not warrant that every historical paper reflects the latest rationalized syllabus for the current academic session. Students and educators are solely responsible for cross-referencing all preparation topics with the official syllabus documents published on their respective board&apos;s official website.
          </p>
          <p>
            If you identify a typographical error, miscalculated mark breakdown, or obsolete topic that requires clarification, please notify us through our <Link href="/contact" className="text-brand-gold hover:underline">Contact page</Link> so our curators can review and update the guide promptly.
          </p>
        </section>

        {/* Section 5: Fair Dealing & Copyright */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-brand-gold shrink-0" />
            5. Intellectual Property & Fair Dealing Doctrine
          </h2>
          <p>
            Original examination papers remain the intellectual property of the statutory boards, councils, and government testing authorities that generated them. QuestionBodh hosts, transcribes, and reformats these public examination papers under the doctrine of <strong className="text-text-primary">Fair Dealing</strong> as recognized under Section 52(1)(h) and Section 52(1)(a) of the Indian Copyright Act, 1957:
          </p>
          <blockquote className="border-l-4 border-brand-gold pl-4 py-2 bg-brand-navy-light/40 rounded-r text-xs sm:text-sm text-text-secondary italic">
            &quot;The reproduction of any work ... as part of questions to be answered in an examination, or in answers to such questions ... shall not constitute an infringement of copyright.&quot;
          </blockquote>
          <p>
            QuestionBodh does not monetize access to original question papers. However, our original editorial summaries, syllabus blueprint analyses, custom website interface design, code, and curated study guides represent proprietary creative work protected under copyright law.
          </p>
        </section>

        {/* Section 6: Third-Party Advertising & External Links */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <ExternalLink className="w-5 h-5 text-brand-gold shrink-0" />
            6. Advertising Disclosures & External Web Links
          </h2>
          <p>
            To sustain our server infrastructure, domain hosting, and continuous academic curation without charging students for access, QuestionBodh may display third-party advertisements served through Google AdSense.
          </p>
          <p>
            Google and third-party advertising vendors use cookies (including the DoubleClick DART cookie) to serve advertisements based on user visits to this and other websites. QuestionBodh does not control the content of third-party advertisements and does not endorse, guarantee, or sponsor any third-party commercial product, tutoring service, or coaching app advertised.
          </p>
          <p>
            Our articles may also contain outbound hyperlinks to official educational board portals (e.g., cbse.gov.in, cisce.org, upmsp.edu.in) for student convenience. QuestionBodh exercises no control over the availability, security, privacy practices, or content of third-party websites.
          </p>
        </section>

        {/* Section 7: Limitation of Liability */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            7. Limitation of Legal Liability
          </h2>
          <p>
            To the maximum extent permitted by applicable law, QuestionBodh, its founder Mohd Aftab, curators, and contributors shall not be held liable for any direct, indirect, incidental, consequential, or punitive damages arising from:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li>Any reliance placed on information, model answers, or study notes published on the website.</li>
            <li>Any examination performance, academic score, admission outcome, or grading decision made by third-party educational bodies.</li>
            <li>Temporary service interruptions, technical server downtime, or loss of downloaded files.</li>
            <li>Any typographical, numerical, or pedagogical inaccuracies in transcribed question papers.</li>
          </ul>
        </section>

        {/* Section 8: DMCA & Copyright Contact */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-brand-gold shrink-0" />
            8. DMCA Takedown & Copyright Notice Procedure
          </h2>
          <p>
            QuestionBodh respects the legitimate intellectual property rights of all copyright holders. If you believe that any material featured on this website infringes upon your copyright and does not fall within educational fair dealing guidelines, please send a written takedown notice to:
          </p>
          <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle text-xs sm:text-sm space-y-1.5">
            <p><strong className="text-text-primary">Designated Editorial Desk:</strong> QuestionBodh Copyright & Legal Desk</p>
            <p><strong className="text-text-primary">Email:</strong> <a href="mailto:questionbodh@gmail.com" className="text-brand-gold hover:underline">questionbodh@gmail.com</a></p>
            <p><strong className="text-text-primary">Subject Header:</strong> <em>&quot;Copyright Takedown Notice / DMCA Inquiry&quot;</em></p>
          </div>
          <p className="text-xs text-text-muted">
            Please include specific URLs, proof of ownership or authorization, and your contact information. Valid inquiries are reviewed and resolved expeditiously within 48 business hours.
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
            <Link href="/terms-of-service" className="text-text-muted hover:text-text-primary">
              Terms of Service
            </Link>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-semibold text-brand-gold hover:text-brand-gold-light"
          >
            Back to Study Guides <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </footer>
      </article>
    </div>
  );
}
