"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full h-14 lg:h-16 bg-brand-navy/80 backdrop-blur-md border-b border-border-subtle transition-all duration-normal">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: Text Logo */}
        <div className="flex items-center">
          <Link
            href="/"
            className="font-outfit text-xl lg:text-2xl font-bold tracking-tight text-brand-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm transition-opacity hover:opacity-95"
            aria-label="QuestionBodh Home"
          >
            Question<span className="text-brand-gold">Bodh</span>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links (Only existing pages for Phase 2) */}
        {/*
          TODO: Add links as pages are built in later phases:
          - /question-papers (Browse Question Papers)
          - /poems/unseen-poems-hindi (Hindi Unseen Poems)
          - /gk/english (General Knowledge)
          - /competitive-exams (Competitive Exams)
          - /university (University Papers)
          - /board (Board Papers)
        */}
        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-fast",
                  isActive
                    ? "text-brand-gold font-semibold"
                    : "text-text-secondary hover:text-brand-gold-light hover:drop-shadow-[0_0_8px_rgba(232,168,23,0.35)]"
                )}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold rounded-full shadow-[0_0_8px_rgba(232,168,23,0.5)]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search Action + Language Toggle Placeholder + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Icon Button (opens search overlay in future phase) */}
          <button
            type="button"
            aria-label="Search question papers"
            title="Search question papers (Coming soon)"
            className="flex items-center justify-center w-9 h-9 rounded-lg text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/60 border border-transparent hover:border-border-subtle transition-all duration-fast active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Language Toggle Placeholder */}
          <div
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-navy-light/80 text-text-secondary border border-border-subtle select-none shadow-sm"
            title="Language selection (Hindi support coming soon)"
            aria-label="Language selection: English active, Hindi coming soon"
          >
            <span className="text-brand-gold font-semibold">EN</span>
            <span className="text-text-muted">/</span>
            <span className="text-text-secondary">हि</span>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/60 border border-transparent hover:border-border-subtle transition-all duration-fast active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold cursor-pointer"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu-drawer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop & Slide-in Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          id="mobile-menu-drawer"
        >
          {/* Dark Blurred Backdrop */}
          <div
            className="fixed inset-0 bg-bg-body/75 backdrop-blur-sm transition-opacity duration-normal"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-in Drawer Container */}
          <div className="fixed inset-y-0 right-0 w-full max-w-xs sm:max-w-sm bg-bg-card border-l border-border-subtle p-6 shadow-2xl flex flex-col justify-between transition-transform duration-normal ease-out animate-in slide-in-from-right">
            <div>
              {/* Drawer Header with Logo and Close Button */}
              <div className="flex items-center justify-between pb-6 border-b border-border-subtle">
                <Link
                  href="/"
                  className="font-outfit text-xl font-bold tracking-tight text-brand-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Question<span className="text-brand-gold">Bodh</span>
                </Link>
                <button
                  type="button"
                  className="flex items-center justify-center w-9 h-9 rounded-lg text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/60 border border-transparent hover:border-border-subtle transition-colors duration-fast cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium transition-colors duration-fast",
                        isActive
                          ? "bg-brand-navy-light/80 text-brand-gold font-semibold border-l-2 border-brand-gold"
                          : "text-text-secondary hover:text-brand-gold-light hover:bg-brand-navy-light/40"
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" aria-hidden="true" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Footer: Language Toggle + Status Info */}
            <div className="pt-6 border-t border-border-subtle flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-text-muted">
                <span>Language / भाषा</span>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-navy-light text-text-secondary border border-border-subtle">
                  <span className="text-brand-gold font-semibold">EN</span>
                  <span>/</span>
                  <span>हि</span>
                </div>
              </div>
              <p className="text-xs text-text-muted text-center">
                Your Question Paper Hub
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
