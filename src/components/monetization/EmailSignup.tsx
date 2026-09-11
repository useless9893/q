"use client";

import React, { useState } from "react";
import { Mail, CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

interface EmailSignupProps {
  variant?: "card" | "banner" | "compact";
  title?: string;
  subtitle?: string;
  className?: string;
}

const EXAM_OPTIONS = [
  { value: "all", label: "All Exams & Updates" },
  { value: "class-10", label: "Class 10 Board Exams" },
  { value: "class-12", label: "Class 12 Board Exams" },
  { value: "competitive", label: "Competitive Exams (SSC, UPSC, Banking)" },
  { value: "university", label: "University & College Question Papers" },
  { value: "cbse", label: "CBSE Sample Papers & Blueprints" },
  { value: "up-board", label: "UP Board Previous Year Papers" },
];

export function EmailSignup({
  variant = "card",
  title = "Get Daily Question Papers & Exam Alerts",
  subtitle = "Join 50,000+ students and educators receiving free previous year papers, marking schemes, and syllabus updates directly in their inbox.",
  className = "",
}: EmailSignupProps) {
  const [email, setEmail] = useState("");
  const [examInterest, setExamInterest] = useState("all");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !email.includes("@") || !email.includes(".")) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    try {
      // Save subscription in localStorage for persistent mock state
      const existing = JSON.parse(localStorage.getItem("qb_subscribers") || "[]");
      const newSubscriber = {
        email: email.trim().toLowerCase(),
        interest: examInterest,
        date: new Date().toISOString(),
      };
      localStorage.setItem("qb_subscribers", JSON.stringify([...existing, newSubscriber]));
    } catch {
      // localStorage may fail in private mode; safely ignore
    }

    setTimeout(() => {
      setStatus("success");
    }, 600);
  };

  if (status === "success") {
    return (
      <div
        className={`p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-brand-navy via-brand-navy-light to-brand-navy border border-brand-gold/40 text-center space-y-4 shadow-xl shadow-brand-navy/30 ${className}`}
        role="alert"
        aria-live="polite"
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-gold/15 border border-brand-gold/40 flex items-center justify-center text-brand-gold animate-bounce">
          <CheckCircle2 className="w-8 h-8 text-brand-gold" />
        </div>
        <div className="space-y-1.5">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-text-primary">
            Thank you for subscribing!
          </h3>
          <p className="text-sm text-text-secondary max-w-md mx-auto">
            You are now on the QuestionBodh priority list. Check your inbox for your first paper bundle and weekly updates.
          </p>
        </div>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setEmail("");
            }}
            className="text-xs text-brand-gold hover:underline font-medium"
          >
            Register another email address
          </button>
        </div>
      </div>
    );
  }

  // Compact variant for sidebars
  if (variant === "compact") {
    return (
      <div
        className={`p-5 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold/30 transition-all space-y-4 ${className}`}
      >
        <div className="flex items-center gap-2.5 text-brand-gold">
          <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
          <h4 className="font-heading text-base font-bold text-text-primary">
            Exam Alerts & Papers
          </h4>
        </div>
        <p className="text-xs text-text-secondary leading-relaxed">
          Free previous papers and answer keys delivered to your inbox every week.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <div>
            <label htmlFor="compact-email" className="sr-only">
              Email address
            </label>
            <input
              id="compact-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="Enter your email"
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-bg-body border border-border-subtle text-text-primary placeholder:text-text-muted text-xs focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all"
            />
          </div>

          <div>
            <label htmlFor="compact-interest" className="sr-only">
              Select Exam or Class
            </label>
            <select
              id="compact-interest"
              value={examInterest}
              onChange={(e) => setExamInterest(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-bg-body border border-border-subtle text-text-primary text-xs focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all cursor-pointer"
            >
              {EXAM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {status === "error" && (
            <p className="text-xs text-red-400">{errorMessage}</p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-gold hover:bg-brand-gold-dark text-brand-navy font-semibold text-xs tracking-wide shadow-md transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
          >
            {status === "loading" ? "Subscribing..." : "Subscribe Free"}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-text-muted pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>No spam. Unsubscribe anytime.</span>
        </div>
      </div>
    );
  }

  // Full Card variant (Homepage & bottom of pages)
  return (
    <section
      aria-labelledby="email-signup-heading"
      className={`relative overflow-hidden p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-brand-navy/95 via-bg-card to-brand-navy-light/90 border border-brand-gold/30 shadow-2xl shadow-brand-navy/40 ${className}`}
    >
      {/* Decorative Glow Elements */}
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand-gold/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-brand-blue/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-gold/15 border border-brand-gold/30 text-brand-gold text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Weekly Question Bank Alerts</span>
        </div>

        <div className="space-y-3">
          <h2
            id="email-signup-heading"
            className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight"
          >
            {title}
          </h2>
          <p className="text-text-secondary text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto space-y-3 sm:space-y-0 sm:flex sm:items-stretch sm:gap-3"
          noValidate
        >
          <div className="flex-1 space-y-2">
            <label htmlFor="newsletter-email" className="sr-only">
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="w-5 h-5 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                placeholder="Enter your student or teacher email"
                required
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-bg-body/90 border border-border-subtle text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all shadow-inner"
              />
            </div>
          </div>

          <div className="sm:w-48">
            <label htmlFor="newsletter-interest" className="sr-only">
              Exam or Class
            </label>
            <select
              id="newsletter-interest"
              value={examInterest}
              onChange={(e) => setExamInterest(e.target.value)}
              className="w-full px-3.5 py-3.5 rounded-xl bg-bg-body/90 border border-border-subtle text-text-primary text-sm focus:outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all cursor-pointer shadow-inner"
            >
              {EXAM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-gold hover:bg-brand-gold-dark text-brand-navy font-bold text-sm tracking-wide shadow-lg shadow-brand-gold/20 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            {status === "loading" ? "Subscribing..." : "Subscribe Free"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {status === "error" && (
          <p className="text-xs text-red-400 font-medium">{errorMessage}</p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-text-muted pt-1">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            100% Free forever
          </span>
          <span>•</span>
          <span>No spam, strictly educational materials</span>
          <span>•</span>
          <span>Instant one-click unsubscribe</span>
        </div>
      </div>
    </section>
  );
}
