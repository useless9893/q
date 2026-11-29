import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";
import Script from "next/script";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "QuestionBodh — Academic Question Papers & Study Guides",
    template: "%s | QuestionBodh",
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  alternates: {
    canonical: SITE_CONFIG.url,
    languages: {
      "en-IN": SITE_CONFIG.url,
      "en": SITE_CONFIG.url,
      "x-default": SITE_CONFIG.url,
    },
  },
  authors: [{ name: SITE_CONFIG.author.name, url: SITE_CONFIG.author.url }],
  creator: SITE_CONFIG.author.name,
  publisher: SITE_CONFIG.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_US", "hi_IN"],
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "QuestionBodh — Academic Question Papers & Study Guides",
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/questionbodh-og.webp",
        width: 1200,
        height: 630,
        alt: "QuestionBodh Exam Papers and Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QuestionBodh — Academic Question Papers & Study Guides",
    description: SITE_CONFIG.description,
    images: ["/questionbodh-og.webp"],
  },
  verification: {
    google: "google375442b868e21bc5.html",
  },
};

const globalStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.url}#website`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.name,
      description: SITE_CONFIG.description,
      inLanguage: "en-IN",
      publisher: {
        "@id": `${SITE_CONFIG.url}#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_CONFIG.url}/?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}#organization`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
        width: 512,
        height: 512,
      },
      founder: {
        "@type": "Person",
        "@id": `${SITE_CONFIG.url}/about#author`,
        name: "Mohd Aftab",
        jobTitle: "Founder & Lead Academic Curator",
        image: `${SITE_CONFIG.url}/founder.webp`,
        url: `${SITE_CONFIG.url}/about`,
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: "questionbodh@gmail.com",
        contactType: "Editorial & Academic Support",
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: [
        "https://twitter.com/questionbodh",
        "https://github.com/questionbodh",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${outfit.variable} ${inter.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="QuestionBodh RSS 2.0 Feed"
          href={`${SITE_CONFIG.url}/feed.xml`}
        />
        <link
          rel="alternate"
          type="application/atom+xml"
          title="QuestionBodh Atom Feed"
          href={`${SITE_CONFIG.url}/atom.xml`}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalStructuredData) }}
        />
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-1C9C8X70M8"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-1C9C8X70M8', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-bg-body text-text-primary min-h-screen flex flex-col justify-between selection:bg-brand-gold selection:text-text-on-gold">
        {/* Header */}
        <header className="border-b border-border-subtle bg-bg-card/95 backdrop-blur-md sticky top-0 z-40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0">
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden border border-border-subtle bg-brand-navy flex items-center justify-center shrink-0">
                <Image
                  src="/sociobodh-logo.webp"
                  alt="QuestionBodh"
                  width={36}
                  height={36}
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-outfit font-bold text-base sm:text-lg tracking-tight text-text-primary leading-tight group-hover:text-brand-gold transition-colors truncate">
                  QuestionBodh
                </span>
                <span className="hidden sm:inline text-[11px] text-text-muted font-medium tracking-wide">
                  Academic Exam Repository
                </span>
              </div>
            </Link>

            <nav className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-text-secondary shrink-0">
              <Link href="/" className="hover:text-brand-gold transition-colors py-1">
                Home
              </Link>
              <Link href="/about" className="hover:text-brand-gold transition-colors py-1">
                About
              </Link>
              <Link href="/contact" className="hover:text-brand-gold transition-colors py-1">
                Contact
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="border-t border-border-subtle bg-bg-card py-10 text-xs text-text-muted mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
              <div className="flex flex-wrap items-center gap-6">
                <Link href="/about" className="hover:text-brand-gold transition-colors">
                  About Us
                </Link>
                <Link href="/contact" className="hover:text-brand-gold transition-colors">
                  Contact Us
                </Link>
                <Link href="/privacy-policy" className="hover:text-brand-gold transition-colors font-medium">
                  Privacy Policy & Ads Policy
                </Link>
                <Link href="/terms-of-service" className="hover:text-brand-gold transition-colors">
                  Terms of Service
                </Link>
                <Link href="/disclaimer" className="hover:text-brand-gold transition-colors">
                  Disclaimer
                </Link>
              </div>
              <p className="text-text-muted">Curated by Mohd Aftab • All rights reserved.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-text-muted text-[11px]">
              <p>© {new Date().getFullYear()} QuestionBodh. Free academic question papers and exam preparation guides.</p>
              <p>Independent educational resource • Not affiliated with any official government board.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
