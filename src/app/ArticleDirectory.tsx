"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { BlogPost } from "@/lib/blog";
import { Search, Calendar, ArrowRight, FileText, X } from "lucide-react";

interface ArticleDirectoryProps {
  initialPosts: BlogPost[];
}

const FILTER_GRADES = ["All", "Class 10", "Class 9", "Class 8", "Class 6"];

export default function ArticleDirectory({ initialPosts }: ArticleDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("All");

  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      // Grade filter
      if (selectedGrade !== "All") {
        const matchesGrade =
          (post.grade && post.grade.includes(selectedGrade)) ||
          post.category.includes(selectedGrade) ||
          post.title.includes(selectedGrade);
        if (!matchesGrade) return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inTitle = post.title.toLowerCase().includes(q);
        const inDesc = post.description.toLowerCase().includes(q);
        const inSubject = (post.subject || "").toLowerCase().includes(q);
        const inCategory = post.category.toLowerCase().includes(q);
        const inKeywords = post.keywords.some((kw) => kw.toLowerCase().includes(q));

        if (!inTitle && !inDesc && !inSubject && !inCategory && !inKeywords) {
          return false;
        }
      }

      return true;
    });
  }, [initialPosts, searchQuery, selectedGrade]);

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5 p-3 sm:p-4 rounded-xl bg-bg-card border border-border-subtle">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search papers by subject, board, or class..."
            className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-brand-navy border border-border-subtle text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:border-brand-gold transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary p-1"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Grade Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 md:pb-0 scrollbar-none -mx-1 px-1">
          {FILTER_GRADES.map((grade) => {
            const isActive = selectedGrade === grade;
            return (
              <button
                key={grade}
                onClick={() => setSelectedGrade(grade)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors min-h-[36px] ${
                  isActive
                    ? "bg-brand-gold text-text-on-gold font-semibold shadow-sm"
                    : "bg-brand-navy text-text-secondary hover:text-text-primary border border-border-subtle"
                }`}
              >
                {grade}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-text-muted px-1">
        <span>
          Showing <strong className="text-text-primary font-medium">{filteredPosts.length}</strong> of{" "}
          <strong className="text-text-primary font-medium">{initialPosts.length}</strong> study articles
        </span>
        {(searchQuery || selectedGrade !== "All") && (
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedGrade("All");
            }}
            className="text-brand-gold hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-16 px-4 bg-bg-card rounded-2xl border border-dashed border-border-default space-y-3">
          <p className="text-text-primary font-medium text-base">No question papers match your filter</p>
          <p className="text-xs text-text-muted max-w-sm mx-auto">
            Try adjusting your search keywords or select &quot;All&quot; to browse all available guides.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedGrade("All");
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 mt-2 rounded-lg bg-brand-gold text-text-on-gold text-xs font-semibold hover:bg-brand-gold-light transition-colors"
          >
            Show All Question Papers
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-bg-card border border-border-subtle hover:border-brand-gold/40 hover:bg-bg-card-hover transition-colors shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs gap-2">
                  <span className="font-semibold text-brand-gold px-2.5 py-0.5 rounded-md bg-brand-navy-light border border-border-subtle truncate max-w-[65%]">
                    {post.category}
                  </span>
                  <span className="text-text-muted flex items-center gap-1 shrink-0">
                    <Calendar className="w-3.5 h-3.5" /> {post.date}
                  </span>
                </div>

                <h3 className="text-base font-bold text-text-primary line-clamp-2 hover:text-brand-gold transition-colors font-outfit leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="text-xs sm:text-sm text-text-secondary line-clamp-3 leading-relaxed">
                  {post.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2">
                {post.downloads.length > 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded shrink-0">
                    <FileText className="w-3 h-3" /> PDF Included
                  </span>
                ) : (
                  <span className="text-[11px] text-text-muted shrink-0">Study Guide</span>
                )}

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold hover:text-brand-gold-light transition-colors shrink-0 py-1"
                >
                  Read & Download <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
