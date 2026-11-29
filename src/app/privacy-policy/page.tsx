import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";
import { Shield, Lock, Eye, CheckCircle2, Cookie, HelpCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Official Privacy Policy and Cookie Statement for QuestionBodh, including Google AdSense advertising disclosures, user rights under GDPR and CCPA, and children's privacy protections.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/privacy-policy`,
    languages: {
      "en-IN": `${SITE_CONFIG.url}/privacy-policy`,
      "en": `${SITE_CONFIG.url}/privacy-policy`,
      "x-default": `${SITE_CONFIG.url}/privacy-policy`,
    },
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article className="p-5 sm:p-8 md:p-10 rounded-2xl bg-bg-card border border-border-subtle shadow-md space-y-8 text-text-secondary leading-relaxed">
        {/* Header */}
        <header className="space-y-3 pb-6 border-b border-border-subtle">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold bg-brand-navy-light text-brand-gold border border-border-subtle">
            <Shield className="w-3.5 h-3.5" />
            <span>Privacy Governance & Data Protection</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight font-outfit">
            Privacy Policy
          </h1>
          <p className="text-sm text-text-muted">
            Last Updated: November 29, 2026 • Effective Date: November 29, 2026
          </p>
        </header>

        {/* Introduction */}
        <section className="space-y-4">
          <p>
            At <strong className="text-text-primary">QuestionBodh</strong> (accessible from{" "}
            <a href={SITE_CONFIG.url} className="text-brand-gold hover:underline">
              {SITE_CONFIG.url}
            </a>
            ), the privacy and digital safety of our visitors—especially secondary and higher secondary school students, parents, and educators—is of paramount importance to us. This Privacy Policy outlines the specific types of information collected, recorded, and processed by QuestionBodh and explains how that information is utilized to maintain our open educational repository.
          </p>
          <p>
            QuestionBodh does not require student registration, user account creation, paid subscription credentials, or phone number submissions to browse our study guides or download examination question papers. You can freely access all resources without providing personal identity documentation.
          </p>
        </section>

        {/* Section 1: Google AdSense */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <Eye className="w-5 h-5 text-brand-gold shrink-0" />
            1. Google AdSense & Third-Party Advertising Policy
          </h2>
          <p>
            To fund web hosting servers, content distribution networks, and ongoing academic curation while keeping all PDF question papers 100% free for students, QuestionBodh displays third-party advertisements served through Google AdSense and its certified advertising partners.
          </p>
          <p>
            Google is a third-party vendor on our website. It uses cookies, including the DoubleClick DART cookie, to serve advertisements to visitors based on their previous visits to QuestionBodh and other sites across the internet:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other web domains.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its network partners to serve contextual and interest-based advertisements to users based on their browsing behavior.
            </li>
            <li>
              Users may opt out of personalized advertising at any time by visiting the official{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-gold hover:underline font-medium"
              >
                Google Ads Settings
              </a>{" "}
              or by visiting{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-gold hover:underline font-medium"
              >
                AboutAds.info
              </a>
              .
            </li>
          </ul>
        </section>

        {/* Section 2: Log Files & Telemetry */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-brand-gold shrink-0" />
            2. Server Log Files & Technical Telemetry
          </h2>
          <p>
            QuestionBodh follows standard web hosting procedures utilizing server log files. These files log visitors automatically when they connect to our web pages. The information collected by log files includes:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li>Internet Protocol (IP) addresses (anonymized for privacy protection)</li>
            <li>Browser type and version (e.g. Chrome, Firefox, Safari, Edge)</li>
            <li>Internet Service Provider (ISP) network identification</li>
            <li>Date and time stamps of site requests</li>
            <li>Referring and exit URLs</li>
            <li>Number of clicks and navigational paths across the site</li>
          </ul>
          <p className="text-xs text-text-muted">
            This technical telemetry is used strictly for analyzing usage trends, administering server resources, mitigating automated bot traffic or malicious scraping attempts, and diagnosing infrastructure bugs. These records are never linked to any personally identifiable information.
          </p>
        </section>

        {/* Section 3: Cookies & Web Beacons */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <Cookie className="w-5 h-5 text-brand-gold shrink-0" />
            3. Cookies, Local Storage & Browser Preferences
          </h2>
          <p>
            Like virtually all modern web portals, QuestionBodh uses cookies and browser local storage to enhance user experience. Cookies are small text files placed on your device to record visitor preferences, remember filter selections across question paper categories, and ensure that cached offline pages remain accessible during unstable internet connections.
          </p>
          <p>
            You have complete control over cookies on your device. You can instruct your web browser to refuse all cookies, alert you when a cookie is being transmitted, or delete existing cookies through your browser&apos;s privacy settings. Note that disabling essential cookies may impact certain interface convenience features, though direct PDF downloading remains fully functional.
          </p>
        </section>

        {/* Section 4: Children's Privacy */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-brand-gold shrink-0" />
            4. Protection of Children&apos;s Privacy (COPPA & DPDP Act)
          </h2>
          <p>
            A substantial portion of our visitors are secondary and higher-secondary school students. QuestionBodh strictly adheres to the Children&apos;s Online Privacy Protection Act (COPPA) and India&apos;s Digital Personal Data Protection (DPDP) Act.
          </p>
          <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle text-xs sm:text-sm space-y-2">
            <p className="font-semibold text-text-primary">
              QuestionBodh does NOT knowingly collect, solicit, or store personal information from children under the age of 13 (or under 18 where applicable).
            </p>
            <p className="text-text-muted leading-relaxed">
              We do not provide public chat rooms, social messaging profiles, or public comment boards where minors could inadvertently share personal contact details. If a parent or guardian believes that their child has provided personal information to us via email, please contact us immediately, and we will delete such data from our records within 24 hours.
            </p>
          </div>
        </section>

        {/* Section 5: GDPR Compliance */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            5. European Union (GDPR) Privacy Rights
          </h2>
          <p>
            For visitors accessing QuestionBodh from the European Economic Area (EEA), you are entitled to statutory data protection rights under the General Data Protection Regulation (GDPR):
          </p>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span><strong className="text-text-primary">Right to Access:</strong> You have the right to request copies of any personal communications or data held by us.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span><strong className="text-text-primary">Right to Rectification:</strong> You have the right to request correction of any inaccurate or incomplete information.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span><strong className="text-text-primary">Right to Erasure (&quot;Right to be Forgotten&quot;):</strong> You have the right to request that we erase your personal communications under certain conditions.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span><strong className="text-text-primary">Right to Object & Restrict Processing:</strong> You have the right to object to our processing of your personal data or request restriction of processing.</span>
            </li>
          </ul>
        </section>

        {/* Section 6: CCPA / CPRA Compliance */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            6. California Consumer Privacy Act (CCPA / CPRA) Rights
          </h2>
          <p>
            Under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA), California residents have specific privacy rights regarding their personal data:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
            <li>The right to know the categories and specific pieces of personal information collected about you.</li>
            <li>The right to request deletion of any personal information collected from you.</li>
            <li>The right to opt out of the &quot;sale&quot; or &quot;sharing&quot; of personal information. <strong className="text-text-primary">QuestionBodh does not sell user data.</strong> We do not trade, rent, or barter student or visitor records to data brokers.</li>
            <li>The right to non-discrimination for exercising any of your consumer privacy rights.</li>
          </ul>
        </section>

        {/* Section 7: Data Security */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit">
            7. Data Security & Storage Architecture
          </h2>
          <p>
            QuestionBodh employs modern industry-standard security safeguards to protect visitor data. Our website is served exclusively over secure Hypertext Transfer Protocol Secure (HTTPS) with TLS encryption. We do not maintain user databases storing passwords, financial information, or payment card records because all materials on this platform are completely free.
          </p>
        </section>

        {/* Section 8: Privacy Inquiries */}
        <section className="space-y-4 pt-6 border-t border-border-subtle">
          <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-brand-gold shrink-0" />
            8. Privacy Inquiries & Contact Details
          </h2>
          <p>
            If you have questions, feedback, or concerns regarding this Privacy Policy or wish to exercise any statutory data protection rights, please contact our dedicated editorial and legal desk:
          </p>
          <div className="p-4 rounded-xl bg-brand-navy border border-border-subtle text-xs sm:text-sm space-y-1.5">
            <p><strong className="text-text-primary">Data Protection Officer:</strong> Mohd Aftab</p>
            <p><strong className="text-text-primary">Email:</strong> <a href="mailto:questionbodh@gmail.com" className="text-brand-gold hover:underline">questionbodh@gmail.com</a></p>
            <p><strong className="text-text-primary">Location:</strong> New Delhi, India</p>
          </div>
        </section>

        {/* Footer Navigation */}
        <footer className="pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="text-brand-gold hover:underline">
              About QuestionBodh
            </Link>
            <Link href="/contact" className="text-text-muted hover:text-text-primary">
              Contact Us
            </Link>
            <Link href="/disclaimer" className="text-text-muted hover:text-text-primary">
              Disclaimer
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
