import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for QuestionBodh, including Google AdSense advertising policies, cookie usage, and user rights.`,
  alternates: { canonical: `${SITE_CONFIG.url}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <article className="p-5 sm:p-8 md:p-10 rounded-2xl bg-bg-card border border-border-subtle shadow-md space-y-6 text-text-secondary leading-relaxed">
        <h1 className="text-3xl font-extrabold text-text-primary mb-2 font-heading">Privacy Policy</h1>
        <p className="text-xs text-text-muted mb-6">Last Updated: November 8, 2026</p>

        <p>
          At <strong className="text-text-primary">QuestionBodh</strong> (accessible from <a href={SITE_CONFIG.url} className="text-brand-gold hover:underline">{SITE_CONFIG.url}</a>), one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by QuestionBodh and how we use it.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          1. Google AdSense & Third-Party Advertising Policy
        </h2>
        <p>
          Google is one of the third-party vendors on our site. It uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet.
        </p>
        <ul className="list-disc list-inside space-y-2 text-text-secondary">
          <li>
            Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to your website or other websites.
          </li>
          <li>
            Google&apos;s use of advertising cookies enables it and its partners to serve ads to your users based on their visit to your sites and/or other sites on the Internet.
          </li>
          <li>
            Users may opt out of personalized advertising by visiting{" "}
            <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">
              Google Ads Settings
            </a>{" "}
            or by visiting{" "}
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">
              AboutAds.info
            </a>.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          2. Log Files
        </h2>
        <p>
          QuestionBodh follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected includes IP addresses, browser type, Internet Service Provider (ISP), date/time stamp, referring/exit pages, and click counts. These are not linked to personally identifiable information.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          3. Cookies and Web Beacons
        </h2>
        <p>
          Like any other website, QuestionBodh uses cookies to store information including visitors&apos; preferences and page visits to optimize browsing experience.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          4. CCPA & GDPR Privacy Rights
        </h2>
        <p>
          We respect all user data rights under CCPA and GDPR, including the right to request information disclosure, correction, or deletion of data, and opting out of any data sharing.
        </p>

        <h2 className="text-xl font-bold text-text-primary pt-4 border-t border-border-subtle">
          5. Contact Information
        </h2>
        <p>
          If you have additional questions regarding our Privacy Policy, contact us at{" "}
          <a href="mailto:questionbodh@gmail.com" className="text-brand-gold hover:underline font-medium">
            questionbodh@gmail.com
          </a>.
        </p>
      </article>
    </div>
  );
}
