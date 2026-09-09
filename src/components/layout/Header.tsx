"use client";

import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Mark client mount for createPortal
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle smooth drawer close animation
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setMobileMenuOpen(false);
      setIsClosing(false);
    }, 250);
  };

  const handleOpen = () => {
    setIsClosing(false);
    setMobileMenuOpen(true);
  };

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [mobileMenuOpen]);

  // Focus close button on open & listen for Escape key
  useEffect(() => {
    if (mobileMenuOpen && !isClosing) {
      closeButtonRef.current?.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileMenuOpen) {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, isClosing]);

  // Mobile Drawer Portal component
  const mobileDrawer =
    mounted && mobileMenuOpen
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            id="mobile-menu-drawer"
          >
            {/* Dark Scrim Backdrop with Fade */}
            <div
              className={cn(
                "fixed inset-0 bg-bg-body/80 backdrop-blur-sm transition-opacity duration-300 ease-out",
                isClosing ? "opacity-0" : "opacity-100"
              )}
              onClick={handleClose}
              aria-hidden="true"
            />

            {/* Slide-in Drawer Container */}
            <div
              className={cn(
                "fixed inset-y-0 right-0 w-full max-w-[320px] sm:max-w-xs h-[100dvh] bg-bg-card border-l border-border-subtle shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out z-[101]",
                "pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] px-5 sm:px-6",
                isClosing ? "translate-x-full" : "translate-x-0"
              )}
            >
              <div className="flex flex-col flex-1">
                {/* Drawer Header with Logo & Touch-friendly Close Button */}
                <div className="flex items-center justify-between pb-4 border-b border-border-subtle">
                  <Link
                    href="/"
                    className="font-outfit text-xl font-bold tracking-tight text-brand-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
                    onClick={handleClose}
                  >
                    Question<span className="text-brand-gold">Bodh</span>
                  </Link>

                  {/* Accessible 44px touch target close button */}
                  <button
                    ref={closeButtonRef}
                    type="button"
                    className="flex items-center justify-center w-11 h-11 -mr-2 rounded-lg text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/60 active:scale-95 border border-transparent hover:border-border-subtle transition-colors duration-fast cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                    onClick={handleClose}
                    aria-label="Close navigation menu"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Mobile Navigation Links */}
                <nav
                  className="mt-6 flex flex-col gap-2"
                  aria-label="Mobile Menu Navigation"
                >
                  {NAV_LINKS.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={handleClose}
                        className={cn(
                          "flex items-center justify-between min-h-[48px] px-4 py-3 rounded-lg text-base font-medium transition-all duration-fast active:scale-[0.99]",
                          isActive
                            ? "bg-brand-navy-light/90 text-brand-gold font-semibold border-l-4 border-brand-gold pl-3"
                            : "text-text-secondary hover:text-brand-gold-light hover:bg-brand-navy-light/40"
                        )}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            className="w-2 h-2 rounded-full bg-brand-gold shadow-glow"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    );
                  })}
                </nav>

                {/* Mobile Quick Notice Card */}
                <div className="mt-6 p-4 rounded-xl bg-brand-navy-light/40 border border-border-subtle text-xs text-text-secondary">
                  <p className="font-semibold text-brand-white mb-1">
                    Your Question Paper Hub
                  </p>
                  <p className="text-text-muted leading-relaxed">
                    New question papers and study sets for all classes and boards are being added daily.
                  </p>
                </div>
              </div>

              {/* Drawer Footer: Language Badge & Status */}
              <div className="pt-4 border-t border-border-subtle flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>Language / भाषा</span>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-navy-light text-text-secondary border border-border-subtle">
                    <span className="text-brand-gold font-semibold">EN</span>
                    <span className="text-text-muted">/</span>
                    <span className="hover:text-brand-white transition-colors">हि</span>
                  </div>
                </div>
                <p className="text-[11px] text-text-muted text-center">
                  © 2026 QuestionBodh
                </p>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header className="sticky top-0 z-50 w-full h-14 lg:h-16 bg-brand-navy/85 backdrop-blur-md border-b border-border-subtle transition-all duration-normal">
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

          {/* Right: Search Action + Language Toggle + Mobile Hamburger */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Search Icon Button */}
            <button
              type="button"
              aria-label="Search question papers"
              title="Search question papers (Coming soon)"
              className="flex items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 sm:w-9 sm:h-9 rounded-lg text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/60 border border-transparent hover:border-border-subtle transition-all duration-fast active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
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

            {/* Mobile Menu Hamburger Button — 44x44px minimum touch target */}
            <button
              type="button"
              className="lg:hidden flex items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 rounded-lg text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/60 border border-transparent hover:border-border-subtle transition-all duration-fast active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold cursor-pointer"
              onClick={handleOpen}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu-drawer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Rendered directly via createPortal to document.body */}
      {mobileDrawer}
    </>
  );
}

export default Header;
