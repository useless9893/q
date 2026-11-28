import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { Mail, Clock, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the QuestionBodh academic editorial team.",
  alternates: { canonical: `${SITE_CONFIG.url}/contact` },
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-4 mb-10">
        <h1 className="text-3xl font-extrabold text-text-primary tracking-tight font-heading">Contact Us</h1>
        <p className="text-text-secondary max-w-2xl leading-relaxed">
          Have a question about our study materials, found an error in an exam key, or want to suggest new board question papers? Reach out to our team.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold/40 transition-all space-y-2">
          <div className="w-10 h-10 rounded-xl bg-brand-navy-light text-brand-gold border border-border-subtle flex items-center justify-center mb-3">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-text-primary text-base">Email Us</h2>
          <p className="text-xs text-text-muted">For general inquiries & partnerships</p>
          <a href="mailto:questionbodh@gmail.com" className="text-sm font-semibold text-brand-gold hover:underline block pt-1">
            questionbodh@gmail.com
          </a>
        </div>

        <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold/40 transition-all space-y-2">
          <div className="w-10 h-10 rounded-xl bg-brand-navy-light text-brand-gold border border-border-subtle flex items-center justify-center mb-3">
            <Clock className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-text-primary text-base">Response Time</h2>
          <p className="text-xs text-text-muted">Editorial review turnaround</p>
          <p className="text-sm font-semibold text-text-primary pt-1">Within 24–48 Business Hours</p>
        </div>

        <div className="p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold/40 transition-all space-y-2">
          <div className="w-10 h-10 rounded-xl bg-brand-navy-light text-brand-gold border border-border-subtle flex items-center justify-center mb-3">
            <MapPin className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-text-primary text-base">Editorial Office</h2>
          <p className="text-xs text-text-muted">Academic & Digital Operations</p>
          <p className="text-sm font-semibold text-text-primary pt-1">New Delhi, India</p>
        </div>
      </div>

      <div className="p-8 rounded-2xl bg-brand-navy-light/40 border border-brand-gold/20 space-y-3">
        <h2 className="text-lg font-bold text-text-primary">Academic Corrections & Submissions</h2>
        <p className="text-sm text-text-secondary leading-relaxed">
          If you are a teacher or educator and notice any discrepancy in our model answers, please send the subject, grade, and specific question details to{" "}
          <a href="mailto:questionbodh@gmail.com" className="font-medium text-brand-gold underline">
            questionbodh@gmail.com
          </a>{" "}
          with the subject header <em>&quot;Academic Revision Request&quot;</em>.
        </p>
      </div>
    </div>
  );
}
