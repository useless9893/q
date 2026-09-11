import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | QuestionBodh",
  description: "The page you are looking for does not exist or has been moved.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-16 text-center">
      {/* Subtle Radial Gradient Surface */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(20, 41, 82, 0.45) 0%, rgba(7, 14, 31, 0.95) 70%, #070E1F 100%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle CSS Dot Grid Pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-25 [background-image:radial-gradient(rgba(232,168,23,0.12)_1px,transparent_1px)] [background-size:28px_28px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center">
        {/* Large 404 Display */}
        <div className="font-outfit text-7xl sm:text-8xl lg:text-9xl font-extrabold text-brand-gold tracking-tight drop-shadow-[0_0_35px_rgba(232,168,23,0.25)] select-none">
          404
        </div>

        {/* Primary Message */}
        <h1 className="font-outfit text-2xl sm:text-3xl font-bold text-brand-white mt-4 tracking-tight">
          Oops! This page doesn&apos;t exist yet.
        </h1>

        {/* Subtitle */}
        <p className="mt-3 text-sm sm:text-base text-text-secondary leading-relaxed max-w-sm">
          We&apos;re adding new question papers every day. Check back soon!
        </p>

        {/* Go Home Button */}
        <div className="mt-8 flex items-center justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-gold text-brand-navy font-semibold text-sm hover:bg-brand-gold-light hover:scale-[1.03] active:scale-[0.98] shadow-md hover:shadow-glow transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-bg-body"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
