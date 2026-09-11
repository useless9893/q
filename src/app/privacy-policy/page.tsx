import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Cookie,
  Eye,
  FileText,
  Lock,
  Mail,
  Sparkles,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/privacy-policy`;

export const metadata: Metadata = {
  title: "Privacy Policy — QuestionBodh",
  description:
    "QuestionBodh's Privacy Policy. Learn how we collect, use, and protect your information, our use of cookies, Google AdSense disclosures, and your privacy rights.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Privacy Policy — QuestionBodh",
    description:
      "QuestionBodh's Privacy Policy. Learn how we collect, use, and protect your information, our use of cookies, and Google AdSense disclosures.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — QuestionBodh",
    description:
      "QuestionBodh's Privacy Policy. Learn how we collect, use, and protect your information, our use of cookies, and Google AdSense disclosures.",
  },
};

export default function PrivacyPolicyPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl,
    name: "Privacy Policy — QuestionBodh",
    description:
      "QuestionBodh's Privacy Policy outlining data practices, cookie usage, third-party advertising, and analytics.",
    url: pageUrl,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      contactPoint: {
        "@type": "ContactPoint",
        email: "contact@questionbodh.com",
        contactType: "customer service",
      },
    },
  };

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen bg-bg-body text-text-primary">
        {/* Breadcrumb */}
        <div className="border-b border-border-subtle bg-bg-card/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <Breadcrumb items={breadcrumbItems} />
          </div>
        </div>

        {/* Header */}
        <header className="border-b border-border-subtle bg-radial from-brand-navy-light/40 via-bg-body to-bg-body py-8 sm:py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-gold/10 text-brand-gold border border-brand-gold/30">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Legal & Transparency</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              Privacy Policy
            </h1>
            <p className="text-text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
              Last updated: September 2026. Your privacy is paramount to us at QuestionBodh. This policy explains what information we collect, how it is used, and your rights regarding cookies and advertising.
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
          {/* Introduction */}
          <section
            aria-labelledby="intro-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <h2
              id="intro-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
            >
              1. Introduction
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              At QuestionBodh (<span className="text-brand-gold font-medium">www.questionbodh.com</span>), accessible from https://www.questionbodh.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by QuestionBodh and how we use it.
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at{" "}
              <a
                href="mailto:contact@questionbodh.com"
                className="text-brand-gold hover:underline font-medium"
              >
                contact@questionbodh.com
              </a>.
            </p>
          </section>

          {/* Log Files */}
          <section
            aria-labelledby="log-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="log-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                2. Log Files & Technical Data
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              QuestionBodh follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting services do this as part of hosting services&apos; analytics. The information collected by log files includes:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-text-secondary">
              <li>Internet Protocol (IP) addresses</li>
              <li>Browser type and version</li>
              <li>Internet Service Provider (ISP)</li>
              <li>Date and time stamp of access</li>
              <li>Referring and exit pages</li>
              <li>Approximate number of clicks and device type</li>
            </ul>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              These details are not linked to any personally identifiable information. The purpose of the information is for analyzing trends, administering the site, tracking users&apos; movement on the website, and gathering demographic information.
            </p>
          </section>

          {/* Cookies and Web Beacons */}
          <section
            aria-labelledby="cookies-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <Cookie className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="cookies-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                3. Cookies and Web Beacons
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Like any other website, QuestionBodh uses &quot;cookies&quot;. These cookies are used to store information including visitors&apos; preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users&apos; experience by customizing our web page content based on visitors&apos; browser type and/or other information.
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              You can choose to disable cookies through your individual browser options. Detailed information about cookie management with specific web browsers can be found at the browsers&apos; respective websites.
            </p>
          </section>

          {/* Google DoubleClick DART Cookie & AdSense */}
          <section
            aria-labelledby="adsense-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <Eye className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="adsense-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                4. Google AdSense & Advertising Partners
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Google is one of the third-party vendors on our site. It uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to www.questionbodh.com and other sites on the internet.
            </p>
            <div className="p-4 rounded-xl bg-brand-navy-light/40 border border-brand-navy-light space-y-2">
              <p className="text-sm font-semibold text-text-primary">
                Important Opt-Out Information:
              </p>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Visitors may choose to decline the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy at:{" "}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-gold hover:underline inline-flex items-center gap-1 font-medium"
                >
                  policies.google.com/technologies/ads
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </p>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                You may also opt out of personalized advertising across third-party ad networks by visiting{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-gold hover:underline inline-flex items-center gap-1 font-medium"
                >
                  www.aboutads.info
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>.
              </p>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Third-party ad servers or ad networks use technologies like cookies, JavaScript, or Web Beacons in their respective advertisements and links that appear on QuestionBodh. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit.
            </p>
            <p className="text-xs sm:text-sm text-text-muted italic">
              Note that QuestionBodh has no access to or control over these cookies that are used by third-party advertisers.
            </p>
          </section>

          {/* Third-Party Analytics */}
          <section
            aria-labelledby="analytics-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <Lock className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="analytics-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                5. Third-Party Analytics Tools
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              We partner with Google Analytics and Microsoft Clarity to understand how you interact with our website through behavioral metrics, heatmaps, and session replay to improve our services and content organization. Website usage data is captured using first and third-party cookies and other tracking technologies to determine the popularity of educational resources and online activity.
            </p>
          </section>

          {/* Children's Privacy */}
          <section
            aria-labelledby="children-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="children-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                6. Children&apos;s Information (COPPA & IT Act)
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              QuestionBodh does not knowingly collect any Personal Identifiable Information from children under the age of 13. Our educational materials (question papers, sample questions, syllabus breakdowns) are completely free to view without registration, login, or submission of any personal information. If you believe that your child provided personal information on our website, we strongly encourage you to contact us immediately, and we will do our best efforts to promptly remove such information from our records.
            </p>
          </section>

          {/* Consent */}
          <section
            aria-labelledby="consent-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <h2
              id="consent-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
            >
              7. Consent
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              By using our website, you hereby consent to our Privacy Policy and agree to its terms.
            </p>
          </section>

          {/* Contact Section */}
          <section
            aria-labelledby="contact-heading"
            className="p-6 sm:p-8 rounded-2xl bg-brand-navy-light/20 border border-brand-gold/20 space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="contact-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                8. Contact for Privacy Inquiries
              </h2>
            </div>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              If you have any questions, comments, or requests regarding this Privacy Policy, please send an email to:
            </p>
            <div className="pt-2">
              <a
                href="mailto:contact@questionbodh.com"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-navy hover:bg-brand-navy-light text-brand-gold font-semibold transition-colors border border-border-subtle text-sm sm:text-base"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                contact@questionbodh.com
              </a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
