import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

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
    <section className="min-h-[65vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="max-w-md mx-auto flex flex-col items-center">
        <span className="font-outfit text-6xl sm:text-7xl font-extrabold text-brand-gold tracking-tight select-none">
          404
        </span>

        <h1 className="font-outfit text-2xl sm:text-3xl font-bold text-text-primary mt-4 tracking-tight">
          Page Not Found
        </h1>

        <p className="mt-3 text-sm text-text-secondary leading-relaxed max-w-sm">
          The question paper, syllabus guide, or article you requested could not be located.
        </p>

        <div className="mt-8 flex items-center justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-gold text-text-on-gold font-semibold text-sm hover:bg-brand-gold-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Question Papers</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
