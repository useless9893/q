import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { SITE_CONFIG } from "@/lib/constants";
import { ArrowLeft, Calendar, User, Download, Eye, FileText, CheckCircle2 } from "lucide-react";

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

  return {
    title: `${post.title} | QuestionBodh`,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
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

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: post.title,
        description: post.description,
        url: pageUrl,
        datePublished: post.date,
        dateModified: post.mtime.toISOString(),
        image: post.images.map((img) => `${SITE_CONFIG.url}${img.src}`),
        author: {
          "@type": "Person",
          name: post.author,
          url: `${SITE_CONFIG.url}/about`,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_CONFIG.url}/sociobodh-logo.webp`,
          },
        },
      },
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

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-gold hover:text-brand-gold-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Articles
          </Link>
        </div>

        {/* Article Header */}
        <header className="space-y-4 pb-8 border-b border-border-subtle">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-navy-light text-brand-gold border border-border-subtle">
              {post.category}
            </span>
            {post.grade && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-bg-card text-text-secondary border border-border-subtle">
                {post.grade}
              </span>
            )}
            {post.subject && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-bg-card text-text-secondary border border-border-subtle">
                {post.subject}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight leading-tight font-heading">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-text-muted pt-1">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-text-muted" /> {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-text-muted" /> {post.date}
            </span>
            {post.downloads.length > 0 && (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4" /> {post.downloads.length} Question Paper PDF Included
              </span>
            )}
          </div>
        </header>

        {/* Article Body */}
        <div
          className="max-w-none py-8 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.htmlContent }}
        />

        {/* Question Paper Downloads Section at bottom */}
        {post.downloads.length > 0 && (
          <section
            id="downloads"
            className="my-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-brand-navy-light/40 to-bg-card border border-brand-gold/30 shadow-md space-y-6"
          >
            <div className="flex items-start gap-3.5 border-b border-border-subtle/80 pb-4">
              <div className="w-12 h-12 rounded-xl bg-brand-gold/20 border border-brand-gold/40 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6 text-brand-gold" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                  Verified Download
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-text-primary">
                  Download Official Question Paper (PDF)
                </h2>
                <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
                  Free instant download with zero sign-up required.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {post.downloads.map((dl, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-xl bg-bg-card border border-border-subtle hover:border-brand-gold/50 transition-all shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h3 className="font-semibold text-text-primary text-base">
                      {dl.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-text-muted">
                      <span>Format: <strong className="text-text-primary">PDF</strong></span>
                      {dl.size && <span>Size: <strong className="text-text-primary">{dl.size}</strong></span>}
                      {dl.examType && <span>Exam: <strong className="text-text-primary">{dl.examType}</strong></span>}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <a
                      href={`/api/download?file=${encodeURIComponent(dl.url)}`}
                      download
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-gold hover:bg-brand-gold-light text-text-on-gold font-semibold text-sm transition-all shadow-sm"
                    >
                      <Download className="w-4 h-4" /> Download PDF
                    </a>
                    <a
                      href={encodeURI(dl.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-border-default bg-bg-card/70 hover:border-brand-gold text-text-primary text-sm font-medium transition-colors"
                    >
                      <Eye className="w-4 h-4" /> Live Preview
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
