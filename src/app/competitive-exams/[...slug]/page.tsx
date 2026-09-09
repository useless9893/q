import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaperPageTemplate } from "@/components/templates/PaperPageTemplate";
import { SITE_CONFIG } from "@/lib/constants";
import {
  getAllPapers,
  getPaperByPath,
  getPaperPath,
} from "@/data/papers";

interface PageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export async function generateStaticParams() {
  const papers = getAllPapers();
  return papers
    .filter((p) => getPaperPath(p).startsWith("/competitive-exams/"))
    .map((paper) => ({
      slug: paper.slug,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const paper = getPaperByPath(`/competitive-exams/${slug.join("/")}`);

  if (!paper) {
    return {
      title: "Competitive Exam Paper Not Found",
      description: "The requested competitive exam question paper could not be found on QuestionBodh.",
    };
  }

  const pageUrl = `${SITE_CONFIG.url}${getPaperPath(paper)}`;

  return {
    title: paper.title,
    description: paper.description,
    keywords: paper.keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${paper.title} | QuestionBodh`,
      description: paper.description,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${paper.title} | QuestionBodh`,
      description: paper.description,
    },
  };
}

export default async function CompetitiveExamPage({ params }: PageProps) {
  const { slug } = await params;
  const paper = getPaperByPath(`/competitive-exams/${slug.join("/")}`);

  if (!paper) {
    notFound();
  }

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Competitive Exams", href: "#" },
    { label: paper.class, href: "#" },
    { label: paper.subject, href: getPaperPath(paper) },
  ];

  return <PaperPageTemplate paper={paper} breadcrumbItems={breadcrumbItems} />;
}
