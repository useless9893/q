import type { FooterSection, NavLink } from "@/types";

export const SITE_CONFIG = {
  name: "QuestionBodh",
  tagline: "Your Question Paper Hub",
  url: "https://www.questionbodh.com",
  description:
    "Find previous year question papers, model papers, syllabus, and solutions across school classes, state and central boards, university semesters, and competitive exams.",
  author: {
    name: "QuestionBodh Editorial Team",
    url: "https://www.questionbodh.com",
  },
  links: {
    twitter: "https://twitter.com/questionbodh",
    github: "https://github.com/questionbodh",
  },
  keywords: [
    "Question Papers",
    "Previous Year Papers",
    "Model Question Papers",
    "Board Exam Papers",
    "Class 8 Question Paper",
    "Class 9 Question Paper",
    "Class 10 Question Paper",
    "Competitive Exams",
  ],
};

// Only include links to pages that exist after Phase 2 (Homepage only)
// TODO: Add as pages are built for future links:
// - /question-papers
// - /poems/unseen-poems-hindi
// - /gk/english
// - /competitive-exams
export const NAV_LINKS: NavLink[] = [
  {
    label: "Home",
    href: "/",
  },
];

// Grouped footer links by section
// Only links to existing pages are active. '#' placeholders used for pages built in later phases.
export const FOOTER_LINKS: Record<string, FooterSection> = {
  quickLinks: {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      // Coming soon resources
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
};

