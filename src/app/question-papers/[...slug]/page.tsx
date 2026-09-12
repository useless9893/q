import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaperPageTemplate } from "@/components/templates/PaperPageTemplate";
import { SITE_CONFIG } from "@/lib/constants";
import {
  getPaperBySlug,
  getAllPapers,
  getPaperPath,
} from "@/data/papers";

interface PageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export async function generateStaticParams() {
  const papers = getAllPapers();
  // Generate all question-papers slugs (and fallback matching)
  return papers
    .filter((p) => getPaperPath(p).startsWith("/question-papers/"))
    .map((paper) => ({
      slug: paper.slug,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const paper = getPaperBySlug(slug);

  if (!paper) {
    return {
      title: "Question Paper Not Found",
      description: "The requested question paper could not be found on QuestionBodh.",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}${getPaperPath(paper)}`;
  const isHindi = paper.language.toLowerCase() === "hindi";

  const ogImageUrl = `${SITE_CONFIG.url}/api/og?title=${encodeURIComponent(paper.title)}&category=${encodeURIComponent(paper.subject)}&grade=${encodeURIComponent(`Class ${paper.class}`)}&board=${encodeURIComponent(paper.board)}&description=${encodeURIComponent(paper.description)}`;

  return {
    title: paper.title,
    description: paper.description,
    keywords: paper.keywords,
    alternates: {
      canonical: pageUrl,
      languages: isHindi ? { hi: pageUrl } : undefined,
    },
    openGraph: {
      title: `${paper.title} | QuestionBodh`,
      description: paper.description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: isHindi ? "hi_IN" : "en_US",
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: paper.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${paper.title} | QuestionBodh`,
      description: paper.description,
      images: [ogImageUrl],
    },
    other: isHindi
      ? {
          "content-language": "hi",
        }
      : undefined,
  };
}

export default async function QuestionPaperPage({ params }: PageProps) {
  const { slug } = await params;
  const paper = getPaperBySlug(slug);

  if (!paper) {
    notFound();
  }

  const classLabel =
    paper.class && paper.class !== "General" && paper.class !== "All Classes"
      ? `Class ${paper.class} `
      : "";

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Question Papers", href: "/question-papers" },
    { label: `${classLabel}${paper.subject}`, href: getPaperPath(paper) },
  ];

  return <PaperPageTemplate paper={paper} breadcrumbItems={breadcrumbItems} />;
}
