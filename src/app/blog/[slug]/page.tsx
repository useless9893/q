import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { SITE_CONFIG } from "@/lib/constants";
import {
  ArrowLeft,
  Calendar,
  User,
  Download,
  Eye,
  FileText,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      description: "The requested article could not be found.",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;
  const heroImage = post.images[0]?.src
    ? `${SITE_CONFIG.url}${post.images[0].src}`
    : `${SITE_CONFIG.url}/opengraph-image`;

  const subjectLower = (post.subject || "").toLowerCase();
  const titleLower = post.title.toLowerCase();

  const languageAlternates: Record<string, string> = {
    "en-IN": pageUrl,
    "en": pageUrl,
    "x-default": pageUrl,
  };

  if (subjectLower.includes("hindi") || titleLower.includes("hindi") || titleLower.includes("kavyansh")) {
    languageAlternates["hi-IN"] = pageUrl;
    languageAlternates["hi"] = pageUrl;
  } else if (subjectLower.includes("telugu") || titleLower.includes("telugu")) {
    languageAlternates["te-IN"] = pageUrl;
    languageAlternates["te"] = pageUrl;
  } else if (subjectLower.includes("bengali") || titleLower.includes("bengali")) {
    languageAlternates["bn-IN"] = pageUrl;
    languageAlternates["bn"] = pageUrl;
  } else if (subjectLower.includes("urdu") || titleLower.includes("urdu")) {
    languageAlternates["ur-IN"] = pageUrl;
    languageAlternates["ur"] = pageUrl;
  } else if (subjectLower.includes("sanskrit") || titleLower.includes("sanskrit")) {
    languageAlternates["sa-IN"] = pageUrl;
    languageAlternates["sa"] = pageUrl;
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: pageUrl,
      languages: languageAlternates,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      alternateLocale: subjectLower.includes("hindi") ? ["hi_IN", "en_US"] : ["en_US"],
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [
        {
          url: heroImage,
          width: 1200,
          height: 669,
          alt: post.images[0]?.alt || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [heroImage],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const pageUrl = `${SITE_CONFIG.url}/blog/${post.slug}`;
  const relatedPosts = getRelatedPosts(post.slug, 3);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_CONFIG.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Question Papers & Guides",
            item: `${SITE_CONFIG.url}/#articles`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_CONFIG.url}/#website`,
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        headline: post.title,
        description: post.description,
        inLanguage: (post.subject || "").toLowerCase().includes("hindi") || post.title.toLowerCase().includes("hindi")
          ? ["hi-IN", "en-IN"]
          : (post.subject || "").toLowerCase().includes("telugu")
          ? ["te-IN", "en-IN"]
          : (post.subject || "").toLowerCase().includes("bengali")
          ? ["bn-IN", "en-IN"]
          : (post.subject || "").toLowerCase().includes("urdu")
          ? ["ur-IN", "en-IN"]
          : (post.subject || "").toLowerCase().includes("sanskrit")
          ? ["sa-IN", "en-IN"]
          : "en-IN",
        url: pageUrl,
        datePublished: post.date,
        dateModified: post.mtime.toISOString(),
        image: post.images.map((img) => `${SITE_CONFIG.url}${img.src}`),
        author: {
          "@type": "Person",
          "@id": `${SITE_CONFIG.url}/about#founder`,
          name: post.author || "Mohd Aftab",
          jobTitle: "Founder & Lead Academic Curator",
          worksFor: {
            "@type": "Organization",
            name: SITE_CONFIG.name,
          },
          url: `${SITE_CONFIG.url}/about`,
          image: `${SITE_CONFIG.url}/founder.webp`,
          knowsAbout: [
            "CBSE Curriculum",
            "Secondary Education",
            "Board Exam Blueprints",
            "Sample Question Papers",
            "Marking Schemes",
          ],
        },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_CONFIG.url}/#organization`,
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
          },
        },
      },
      ...(post.faqs && post.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: post.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
      ...(post.downloads.length > 0
        ? [
            {
              "@type": "LearningResource",
              "@id": `${pageUrl}#learning-resource`,
              name: post.title,
              description: post.description,
              learningResourceType: "Question Paper",
              educationalLevel: post.grade || "Secondary Education",
              url: pageUrl,
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Breadcrumb with Back Action */}
        <div className="mb-6 flex items-center justify-between gap-4 text-xs sm:text-sm text-text-muted">
          <nav aria-label="Breadcrumbs" className="flex items-center gap-1.5 truncate">
            <Link href="/" className="hover:text-brand-gold transition-colors shrink-0">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-text-muted/60 shrink-0" />
            <Link href="/" className="hover:text-brand-gold transition-colors shrink-0">
              Question Papers
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-text-muted/60 shrink-0" />
            <span className="text-text-secondary truncate">
              {post.title}
            </span>
          </nav>

          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-brand-gold hover:text-brand-gold-light transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Papers
          </Link>
        </div>

        {/* Article Header */}
        <header className="space-y-4 pb-8 border-b border-border-subtle">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-brand-navy-light text-brand-gold border border-border-subtle">
              {post.category}
            </span>
            {post.grade && (
              <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-bg-card text-text-secondary border border-border-subtle">
                {post.grade}
              </span>
            )}
            {post.subject && (
              <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-bg-card text-text-secondary border border-border-subtle">
                {post.subject}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight leading-tight font-outfit">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-text-muted pt-1">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-brand-gold" /> {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-text-muted" /> {post.date}
            </span>
            {post.downloads.length > 0 && (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> {post.downloads.length} Official PDF Included
              </span>
            )}
          </div>
        </header>

        {/* Article Body */}
        <div
          className="article-content max-w-none py-8"
          dangerouslySetInnerHTML={{ __html: post.htmlContent }}
        />

        {/* Question Paper Downloads Section at bottom */}
        {post.downloads.length > 0 && (
          <section
            id="downloads"
            className="my-10 p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-default space-y-6 shadow-sm"
          >
            <div className="flex items-start gap-3.5 border-b border-border-subtle pb-4">
              <div className="w-10 h-10 rounded-xl bg-brand-navy-light border border-border-subtle flex items-center justify-center shrink-0 text-brand-gold">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                  Verified Download
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-text-primary font-outfit">
                  Download Official Question Paper (PDF)
                </h2>
                <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
                  Free verified download with step-by-step marking schemes. No registration required.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {post.downloads.map((dl, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-xl bg-brand-navy border border-border-subtle hover:border-brand-gold/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h3 className="font-semibold text-text-primary text-sm sm:text-base">
                      {dl.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-text-muted">
                      <span>Format: <strong className="text-text-primary">PDF</strong></span>
                      {dl.size && <span>Size: <strong className="text-text-primary">{dl.size}</strong></span>}
                      {dl.examType && <span>Exam: <strong className="text-text-primary">{dl.examType}</strong></span>}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0 w-full sm:w-auto">
                    <a
                      href={`/api/download?file=${encodeURIComponent(dl.url)}`}
                      download
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-brand-gold hover:bg-brand-gold-light text-text-on-gold font-semibold text-xs transition-colors shadow-sm w-full sm:w-auto min-h-[38px]"
                    >
                      <Download className="w-3.5 h-3.5" /> Download PDF
                    </a>
                    <a
                      href={encodeURI(dl.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-border-default bg-bg-card hover:border-brand-gold text-text-primary text-xs font-medium transition-colors w-full sm:w-auto min-h-[38px]"
                    >
                      <Eye className="w-3.5 h-3.5" /> Preview
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Author Credentials Profile */}
        <section
          aria-label="Author Profile & Credentials"
          className="my-10 p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-subtle shadow-sm"
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-border-subtle shrink-0 bg-brand-navy">
              <Image
                src="/founder.webp"
                alt="Mohd Aftab - Founder & Lead Academic Curator"
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>

            <div className="space-y-2 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-text-primary font-outfit">
                      Mohd Aftab
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <ShieldCheck className="w-3 h-3" /> Academic Curator
                    </span>
                  </div>
                  <p className="text-xs text-brand-gold font-medium">
                    Founder & Lead Academic Curator, QuestionBodh
                  </p>
                </div>

                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-text-muted hover:text-brand-gold transition-colors"
                >
                  About Mission <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                Dedicated to organizing authentic, open educational resources across India. Every question paper, syllabus blueprint, and marking scheme on QuestionBodh is cross-referenced with official board releases for maximum accuracy.
              </p>

              <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[11px] text-text-muted">
                <span className="px-2 py-0.5 rounded bg-brand-navy border border-border-subtle">
                  CBSE & State Board Aligned
                </span>
                <span className="px-2 py-0.5 rounded bg-brand-navy border border-border-subtle">
                  Official Marking Schemes
                </span>
                <span className="px-2 py-0.5 rounded bg-brand-navy border border-border-subtle">
                  100% Free Open Access
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Related Question Papers & Guides */}
        {relatedPosts.length > 0 && (
          <section
            aria-label="Related Question Papers and Study Guides"
            className="my-10 pt-8 border-t border-border-subtle space-y-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                  Explore Further
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-text-primary font-outfit mt-0.5">
                  Related Question Papers & Revision Guides
                </h2>
              </div>
              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-brand-gold hover:text-brand-gold-light"
              >
                Browse All <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group p-4 rounded-xl bg-bg-card border border-border-subtle hover:border-brand-gold/40 hover:bg-bg-card-hover transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5">
                      {rel.grade && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-brand-navy-light text-brand-gold border border-border-subtle">
                          {rel.grade}
                        </span>
                      )}
                      {rel.subject && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-brand-navy text-text-secondary border border-border-subtle">
                          {rel.subject}
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-text-primary text-sm line-clamp-2 group-hover:text-brand-gold transition-colors font-outfit">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-text-muted line-clamp-2">
                      {rel.description}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-border-subtle flex items-center justify-between text-[11px] text-brand-gold font-medium">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
