"use client";

import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Search,
  X,
  ChevronDown,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Award,
  Building2,
  FileText,
  Brain,
  Sparkles,
} from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";

function getCategoryIcon(label: string) {
  const l = label.toLowerCase();
  if (l.includes("board")) return Building2;
  if (l.includes("competitive")) return Award;
  if (l.includes("universit")) return GraduationCap;
  if (l.includes("chapter") || l.includes("poem")) return BookOpen;
  if (l.includes("gk") || l.includes("quiz")) return Brain;
  return FileText;
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleDropdownEnter = (label: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setActiveDropdown(label);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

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
      if (event.key === "Escape") {
        if (activeDropdown) setActiveDropdown(null);
        if (mobileMenuOpen) handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, isClosing, activeDropdown]);

  // Mobile Drawer Portal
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
                "fixed inset-y-0 right-0 w-full max-w-[340px] sm:max-w-sm h-[100dvh] bg-bg-card border-l border-border-subtle shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out z-[101]",
                "pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] px-5 sm:px-6 overflow-y-auto",
                isClosing ? "translate-x-full" : "translate-x-0"
              )}
            >
              <div className="flex flex-col flex-1">
                {/* Drawer Header with Logo & Touch-friendly Close Button */}
                <div className="flex items-center justify-between pb-4 border-b border-border-subtle shrink-0">
                  <div onClick={handleClose}>
                    <Logo size="sm" />
                  </div>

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

                {/* Mobile Navigation List with Accordions */}
                <nav
                  className="mt-6 flex flex-col gap-2 flex-1"
                  aria-label="Mobile Menu Navigation"
                >
                  {NAV_LINKS.map((link) => {
                    const hasItems = Boolean(link.items && link.items.length > 0);
                    const isSectionExpanded = mobileExpandedSection === link.label;

                    if (!hasItems && link.href) {
                      const isActive = pathname === link.href;
                      return (
                        <Link
                          key={link.label}
                          href={link.href}
                          onClick={handleClose}
                          className={cn(
                            "flex items-center justify-between min-h-[48px] px-4 py-3 rounded-xl text-base font-medium transition-all duration-fast",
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
                    }

                    const CategoryIcon = getCategoryIcon(link.label);

                    return (
                      <div
                        key={link.label}
                        className="rounded-xl border border-border-subtle/70 bg-bg-body/40 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpandedSection(
                              isSectionExpanded ? null : link.label
                            )
                          }
                          className="w-full flex items-center justify-between min-h-[48px] px-4 py-3 text-base font-medium text-text-primary hover:text-brand-gold transition-colors text-left"
                          aria-expanded={isSectionExpanded}
                        >
                          <div className="flex items-center gap-2.5">
                            <CategoryIcon className="w-4 h-4 text-brand-gold" />
                            <span>{link.label}</span>
                          </div>
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 text-text-muted transition-transform duration-200",
                              isSectionExpanded && "rotate-180 text-brand-gold"
                            )}
                          />
                        </button>

                        {isSectionExpanded && link.items && (
                          <div className="px-3 pb-3 pt-1 space-y-1 bg-bg-card/70 border-t border-border-subtle/50">
                            {link.items.map((item) => {
                              const isItemActive = pathname === item.href;
                              return (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={handleClose}
                                  className={cn(
                                    "flex flex-col p-2.5 rounded-lg text-sm transition-colors",
                                    isItemActive
                                      ? "bg-brand-navy-light text-brand-gold font-medium"
                                      : "text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/50"
                                  )}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="font-medium text-text-primary">
                                      {item.label}
                                    </span>
                                    {item.badge && (
                                      <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-gold/15 text-brand-gold border border-brand-gold/30">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                  {item.description && (
                                    <span className="text-xs text-text-muted mt-0.5 line-clamp-1">
                                      {item.description}
                                    </span>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>

                {/* Mobile Notice */}
                <div className="my-6 p-4 rounded-xl bg-brand-navy-light/40 border border-border-subtle text-xs text-text-secondary shrink-0">
                  <div className="flex items-center gap-1.5 text-brand-gold font-semibold mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>55+ Verified Paper Hubs</span>
                  </div>
                  <p className="text-text-muted leading-relaxed">
                    Class 6–12, state board matric, degree semesters, and competitive exams.
                  </p>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="pt-4 border-t border-border-subtle flex flex-col gap-3 shrink-0">
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>Language / भाषा</span>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-navy-light text-text-secondary border border-border-subtle">
                    <span className="text-brand-gold font-semibold">EN</span>
                    <span className="text-text-muted">/</span>
                    <span className="text-text-muted">हि</span>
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
      <header className="sticky top-0 z-50 w-full h-14 lg:h-16 bg-brand-navy/90 backdrop-blur-md border-b border-border-subtle transition-all duration-normal">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Brand Logo */}
          <div className="flex items-center shrink-0">
            <Logo size="sm" />
          </div>

          {/* Center: Desktop Navigation Links with Dropdown Menus */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((link) => {
              const hasItems = Boolean(link.items && link.items.length > 0);
              const isOpen = activeDropdown === link.label;

              if (!hasItems && link.href) {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={cn(
                      "px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-fast",
                      isActive
                        ? "text-brand-gold font-semibold bg-brand-navy-light/60 shadow-sm"
                        : "text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/40"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              }

              const isChildActive = link.items?.some((item) =>
                pathname.startsWith(item.href)
              );

              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => handleDropdownEnter(link.label)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDropdown(isOpen ? null : link.label)
                    }
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-fast cursor-pointer",
                      isOpen || isChildActive
                        ? "text-brand-gold font-semibold bg-brand-navy-light/60"
                        : "text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/40"
                    )}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        isOpen && "rotate-180 text-brand-gold"
                      )}
                    />
                  </button>

                  {/* Dropdown Menu Panel: Rendered in SSR DOM for SEO crawlability */}
                  {link.items && (
                    <div
                      className={cn(
                        "absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 w-80 xl:w-96 transition-all duration-200",
                        isOpen
                          ? "opacity-100 pointer-events-auto translate-y-0 visible"
                          : "opacity-0 pointer-events-none -translate-y-1 invisible"
                      )}
                      role="menu"
                      aria-orientation="vertical"
                      aria-hidden={!isOpen}
                    >
                      {/* Outer Hardware Shell */}
                      <div className="p-2 rounded-2xl bg-brand-navy-light/95 backdrop-blur-xl border border-border-subtle shadow-2xl ring-1 ring-white/10">
                        {/* Inner Core Container */}
                        <div className="max-h-[70vh] overflow-y-auto space-y-1 p-1">
                          {link.items.map((item) => {
                            const isItemActive = pathname === item.href;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                role="menuitem"
                                className={cn(
                                  "group flex items-start justify-between p-3 rounded-xl transition-all duration-fast",
                                  isItemActive
                                    ? "bg-brand-gold/15 border border-brand-gold/30 text-brand-gold"
                                    : "hover:bg-bg-card/90 hover:border-brand-gold/30 text-text-primary border border-transparent"
                                )}
                              >
                                <div className="space-y-0.5 pr-2">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold group-hover:text-brand-gold transition-colors">
                                      {item.label}
                                    </span>
                                    {item.badge && (
                                      <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded-full bg-brand-gold/20 text-brand-gold border border-brand-gold/40">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                  {item.description && (
                                    <p className="text-xs text-text-muted leading-relaxed group-hover:text-text-secondary transition-colors line-clamp-1">
                                      {item.description}
                                    </p>
                                  )}
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-text-muted group-hover:text-brand-gold group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right: Search Action + Language Badge + Mobile Hamburger */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Search Link Button leading to Homepage Search */}
            <Link
              href="/#search-section"
              aria-label="Search question papers"
              title="Search question papers"
              className="flex items-center justify-center min-w-[40px] min-h-[40px] w-10 h-10 rounded-lg text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/60 border border-transparent hover:border-border-subtle transition-all duration-fast active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </Link>

            {/* Language Toggle */}
            <div
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-navy-light/80 text-text-secondary border border-border-subtle select-none shadow-sm"
              title="Language selection"
              aria-label="Language selection"
            >
              <span className="text-brand-gold font-semibold">EN</span>
              <span className="text-text-muted">/</span>
              <span className="text-text-secondary">हि</span>
            </div>

            {/* Mobile Menu Hamburger Button */}
            <button
              type="button"
              className="flex lg:hidden items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 rounded-lg text-text-secondary hover:text-brand-gold hover:bg-brand-navy-light/60 active:scale-95 border border-transparent hover:border-border-subtle transition-colors duration-fast cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
              onClick={handleOpen}
              aria-label="Open main navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu-drawer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Render Mobile Drawer via Portal */}
      {mobileDrawer}
    </>
  );
}
