import Link from "next/link";
import { Globe, Share2 } from "lucide-react";

export function Footer() {
  return (
    <>
      {/* <!-- ADSENSE: Footer ad placeholder --> */}
      <footer className="w-full bg-bg-card border-t border-border-subtle transition-colors duration-normal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Main 4-Column Grid: 4 cols on desktop, 2 cols on tablet, 1 col stacked on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Column 1: Brand & Description & Social Placeholders */}
            <div className="flex flex-col">
              <Link
                href="/"
                className="font-outfit text-xl font-bold tracking-tight text-brand-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm transition-opacity hover:opacity-95"
                aria-label="QuestionBodh Home"
              >
                Question<span className="text-brand-gold">Bodh</span>
              </Link>
              <p className="mt-3 text-sm text-text-secondary leading-relaxed max-w-xs">
                Find question papers for all classes, boards, and competitive exams.
              </p>

              {/* Social Icons Placeholders (No real links yet) */}
              <div className="flex items-center gap-3 mt-5" aria-label="Social links">
                <span
                  title="Social community (Coming soon)"
                  className="w-8 h-8 rounded-full bg-brand-navy-light/60 border border-border-subtle flex items-center justify-center text-text-secondary hover:text-brand-gold hover:border-brand-gold/50 transition-colors duration-fast cursor-default select-none"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </span>
                <span
                  title="Online network (Coming soon)"
                  className="w-8 h-8 rounded-full bg-brand-navy-light/60 border border-border-subtle flex items-center justify-center text-text-secondary hover:text-brand-gold hover:border-brand-gold/50 transition-colors duration-fast cursor-default select-none"
                >
                  <Globe className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-outfit text-xs font-semibold uppercase tracking-wider text-text-primary mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm" role="list">
                <li>
                  <Link
                    href="/"
                    className="text-text-secondary hover:text-brand-gold transition-colors duration-fast"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-text-secondary hover:text-brand-gold transition-colors duration-fast"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-text-secondary hover:text-brand-gold transition-colors duration-fast"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Resources (Coming Soon — no broken links) */}
            <div>
              <h3 className="font-outfit text-xs font-semibold uppercase tracking-wider text-text-primary mb-4">
                Resources
              </h3>
              <div className="flex flex-col items-start gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-navy-light text-brand-gold border border-border-subtle">
                  Coming Soon
                </span>
                <p className="text-xs text-text-muted leading-relaxed">
                  Curated study materials, model papers, and syllabus guides are currently being prepared.
                </p>
              </div>
            </div>

            {/* Column 4: Legal */}
            <div>
              <h3 className="font-outfit text-xs font-semibold uppercase tracking-wider text-text-primary mb-4">
                Legal
              </h3>
              <ul className="space-y-2.5 text-sm" role="list">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-text-secondary hover:text-brand-gold transition-colors duration-fast"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-of-service"
                    className="text-text-secondary hover:text-brand-gold transition-colors duration-fast"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/disclaimer"
                    className="text-text-secondary hover:text-brand-gold transition-colors duration-fast"
                  >
                    Disclaimer
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 lg:mt-12 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
            <p>© 2026 QuestionBodh. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <span className="text-error" aria-label="love">❤️</span> for students
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
