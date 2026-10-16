import Link from "next/link";
import { Globe, Share2 } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { FOOTER_LINKS, SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const { quickLinks, resources, legal } = FOOTER_LINKS;

  return (
    <>
      {/* <!-- ADSENSE: Footer ad placeholder --> */}
      <footer className="w-full bg-bg-card border-t border-border-subtle transition-colors duration-normal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Main 4-Column Grid: 4 cols on desktop, 2 cols on tablet, 1 col stacked on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Column 1: Brand & Description & Social Links */}
            <div className="flex flex-col">
              <Logo size="sm" />
              <p className="mt-3 text-sm text-text-secondary leading-relaxed max-w-xs">
                Find question papers for all classes, boards, and competitive exams.
              </p>

              {/* Verified Social Channels */}
              <div className="flex items-center gap-3 mt-5" aria-label="Social links">
                <a
                  href={SITE_CONFIG.links.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="QuestionBodh on Twitter"
                  className="w-8 h-8 rounded-full bg-brand-navy-light/60 border border-border-subtle flex items-center justify-center text-text-secondary hover:text-brand-gold hover:border-brand-gold/50 transition-colors duration-fast"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="QuestionBodh on GitHub"
                  className="w-8 h-8 rounded-full bg-brand-navy-light/60 border border-border-subtle flex items-center justify-center text-text-secondary hover:text-brand-gold hover:border-brand-gold/50 transition-colors duration-fast"
                >
                  <Globe className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-outfit text-xs font-semibold uppercase tracking-wider text-text-primary mb-4">
                {quickLinks.title}
              </h3>
              <ul className="space-y-2.5 text-sm" role="list">
                {quickLinks.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-text-secondary hover:text-brand-gold transition-colors duration-fast"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Featured Papers & Exams (Real verified routes) */}
            <div>
              <h3 className="font-outfit text-xs font-semibold uppercase tracking-wider text-text-primary mb-4">
                {resources.title}
              </h3>
              <ul className="space-y-2.5 text-sm" role="list">
                {resources.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-text-secondary hover:text-brand-gold transition-colors duration-fast"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Legal */}
            <div>
              <h3 className="font-outfit text-xs font-semibold uppercase tracking-wider text-text-primary mb-4">
                {legal.title}
              </h3>
              <ul className="space-y-2.5 text-sm" role="list">
                {legal.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-text-secondary hover:text-brand-gold transition-colors duration-fast"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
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

          {/* Centered Attribution */}
          <div className="mt-4 pt-3 border-t border-border-subtle/50 text-center text-xs text-text-muted">
            Design and develop by{" "}
            <a
              href="https://www.cloudninjadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-ninja text-brand-gold hover:text-brand-gold-light hover:underline transition-colors tracking-wide"
            >
              Cloud ninja dev
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
