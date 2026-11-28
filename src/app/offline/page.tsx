"use client";

import React from "react";
import Link from "next/link";
import { WifiOff, RefreshCw, Home, BookOpen } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6 p-8 rounded-3xl bg-bg-card border border-border-subtle shadow-2xl">
        <div className="w-14 h-14 mx-auto rounded-xl bg-brand-navy-light border border-border-subtle flex items-center justify-center text-brand-gold">
          <WifiOff className="w-7 h-7 text-brand-gold" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h1 className="font-outfit text-2xl sm:text-3xl font-bold text-text-primary">
            You are Offline
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed">
            Your internet connection was interrupted. Any question papers and study guides you visited earlier are cached and still readable.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.location.reload();
              }
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-brand-gold hover:bg-brand-gold-light text-text-on-gold font-semibold text-sm transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Reconnecting</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-border-subtle bg-bg-card hover:border-brand-gold/40 text-text-primary font-medium text-sm transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
        </div>

        <div className="border-t border-border-subtle/80 pt-4 text-xs text-text-muted flex items-center justify-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-brand-gold" />
          <span>QuestionBodh Offline Paper Storage Active</span>
        </div>
      </div>
    </div>
  );
}
