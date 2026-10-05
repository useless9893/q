"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

export interface SearchItem {
  title: string;
  href: string;
  category: string;
  type: string;
}

interface HeroSearchBarProps {
  items: SearchItem[];
}

export function HeroSearchBar({ items }: HeroSearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);

  const query = searchQuery.trim().toLowerCase();
  const searchResults = query
    ? items
        .filter(
          (item) =>
            item.title.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        )
        .slice(0, 6)
    : [];

  return (
    <div className="relative mt-8 sm:mt-10 w-full max-w-xl mx-auto">
      <div className="relative flex items-center rounded-full bg-bg-card/90 border border-border-default hover:border-border-strong focus-within:border-brand-gold focus-within:ring-4 focus-within:ring-brand-gold/15 shadow-lg transition-all duration-normal px-4 py-2 sm:py-2.5 gap-3">
        <Search
          className="w-5 h-5 text-text-muted transition-colors duration-fast shrink-0 ml-1"
          aria-hidden="true"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setShowSearchResults(true);
          }}
          onFocus={() => setShowSearchResults(true)}
          placeholder="Search by class, subject, board, or exam..."
          className="w-full bg-transparent text-sm sm:text-base text-text-primary placeholder:text-text-muted focus:outline-none"
          aria-label="Search question papers by class, subject, or exam"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="text-xs text-text-muted hover:text-text-primary px-2"
          >
            Clear
          </button>
        )}
      </div>

      {/* Instant Filter Results Dropdown */}
      {showSearchResults && searchQuery.trim() && (
        <div className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl bg-brand-navy-light/95 backdrop-blur-xl border border-border-subtle shadow-2xl z-50 text-left space-y-1 ring-1 ring-white/10 max-h-80 overflow-y-auto">
          {searchResults.length > 0 ? (
            searchResults.map((res) => (
              <Link
                key={res.href}
                href={res.href}
                onClick={() => setShowSearchResults(false)}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-bg-card text-left transition-colors group"
              >
                <div className="pr-3">
                  <p className="text-sm font-semibold text-text-primary group-hover:text-brand-gold transition-colors line-clamp-1">
                    {res.title}
                  </p>
                  <span className="text-xs text-text-muted">
                    {res.category}
                  </span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-gold/15 text-brand-gold border border-brand-gold/30 shrink-0">
                  {res.type}
                </span>
              </Link>
            ))
          ) : (
            <div className="p-4 text-center text-sm text-text-muted">
              No exact match for &quot;{searchQuery}&quot;. Browse sections below.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
