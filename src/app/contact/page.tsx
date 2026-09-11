import React from "react";
import { Metadata } from "next";
import {
  AlertCircle,
  BookOpen,
  Clock,
  HelpCircle,
  Mail,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { SITE_CONFIG } from "@/lib/constants";

const pageUrl = `${SITE_CONFIG.url}/contact`;

export const metadata: Metadata = {
  title: "Contact Us — QuestionBodh",
  description:
    "Get in touch with the QuestionBodh team. Reach out for content corrections, paper requests, copyright concerns, or general feedback at contact@questionbodh.com.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Contact Us — QuestionBodh",
    description:
      "Get in touch with the QuestionBodh team for content corrections, paper requests, or general feedback.",
    url: pageUrl,
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us — QuestionBodh",
    description:
      "Get in touch with the QuestionBodh team for content corrections, paper requests, or general feedback.",
  },
};

export default function ContactPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": pageUrl,
    name: "Contact QuestionBodh",
    description:
      "Contact the QuestionBodh editorial team for content corrections, paper requests, copyright concerns, or general feedback.",
    url: pageUrl,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      contactPoint: {
        "@type": "ContactPoint",
        email: "contact@questionbodh.com",
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
      },
    },
  };

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "/contact" },
  ];

  const contactReasons = [
    {
      icon: AlertCircle,
      title: "Report a Content Error",
      description:
        "Found a typo, incorrect answer, or wrong question in a paper? Let us know the page URL and the specific error so our editorial team can fix it promptly.",
    },
    {
      icon: BookOpen,
      title: "Request a Question Paper",
      description:
        "Need a question paper for a specific class, subject, board, or university that we don't have yet? Send us the details and we'll prioritize adding it.",
    },
    {
      icon: MessageSquare,
      title: "Copyright or Takedown Request",
      description:
        "If you believe any content on our site infringes your copyright, please email us with the specific URLs and proof of ownership. We respond to valid takedown requests within 48 hours.",
    },
    {
      icon: HelpCircle,
      title: "General Feedback & Suggestions",
      description:
        "Ideas for improving QuestionBodh? Suggestions for new features or categories? We genuinely read every email and use feedback to improve the platform.",
    },
  ];

  const faqs = [
    {
      question: "How do I request a new question paper?",
      answer:
        "Email us at contact@questionbodh.com with the class, subject, board/university name, exam year, and exam type (SA1, SA2, Annual, Semester, etc.). Our editorial team will review and add it to our publishing queue.",
    },
    {
      question: "How do I report an error in a question paper?",
      answer:
        "Send us the full page URL where you found the error, along with a description of what's incorrect (wrong answer, missing question, typo, etc.). We typically fix verified errors within 24 to 48 hours.",
    },
    {
      question: "Do you accept guest contributions or paper submissions?",
      answer:
        "Yes, if you have verified question papers from official examination sources and would like to contribute, email us the details. All submissions go through our editorial verification process before publication.",
    },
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
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Get in Touch</span>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-text-primary leading-tight">
              Contact Us
            </h1>
            <p className="text-text-secondary text-sm sm:text-base max-w-2xl leading-relaxed">
              Have a question, found an error, or want to request a paper? We&apos;d love to hear from you. Reach out via email — we typically respond within 24 to 48 hours.
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-10">
          {/* Primary Contact Card */}
          <section
            aria-labelledby="contact-email-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="contact-email-heading"
                className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
              >
                Email Us
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="mailto:contact@questionbodh.com"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-brand-gold/10 border border-brand-gold/30 text-brand-gold font-semibold text-base sm:text-lg hover:bg-brand-gold/20 transition-colors duration-fast"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
                contact@questionbodh.com
              </a>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-brand-navy-light/40 border border-brand-gold/20 text-sm">
              <Clock className="w-5 h-5 text-brand-gold shrink-0" aria-hidden="true" />
              <p className="text-text-secondary">
                <strong className="text-text-primary font-semibold">Response time:</strong>{" "}
                We typically respond to all emails within 24 to 48 hours on working days. Copyright and takedown requests are handled on priority.
              </p>
            </div>
          </section>

          {/* What to Contact About */}
          <section
            aria-labelledby="contact-reasons-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-5"
          >
            <h2
              id="contact-reasons-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-text-primary"
            >
              What Can You Contact Us About?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactReasons.map((reason, index) => {
                const IconComponent = reason.icon;
                return (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-bg-body/60 border border-border-subtle space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-brand-gold uppercase tracking-wider">
                      <IconComponent className="w-4 h-4" />
                      <span>{reason.title}</span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* FAQs */}
          <section
            aria-labelledby="contact-faqs-heading"
            className="p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <HelpCircle className="w-5 h-5 text-brand-gold" aria-hidden="true" />
              <h2
                id="contact-faqs-heading"
                className="font-heading text-xl font-bold text-text-primary"
              >
                Frequently Asked Questions
              </h2>
            </div>

            <div className="divide-y divide-border-subtle/80 space-y-2 pt-2">
              {faqs.map((faq, index) => (
                <details key={index} className="group py-3 select-none cursor-pointer">
                  <summary className="flex items-center justify-between font-medium text-text-primary text-sm sm:text-base group-hover:text-brand-gold transition-colors">
                    <span>{faq.question}</span>
                    <span className="text-brand-gold text-lg transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="text-sm text-text-secondary mt-2.5 leading-relaxed pl-1">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
