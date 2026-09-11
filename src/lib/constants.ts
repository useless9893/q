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

// Top-level navigation links for active index and core hub routes.
// Rule: DO NOT add a nav link unless clicking it leads to a real, working page.
export const NAV_LINKS: NavLink[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "GK Quiz",
    href: "/gk/english",
  },
];

// Grouped footer links by section.
// Rule: Every link must lead to a real, working page (no broken links or placeholders).
export const FOOTER_LINKS: Record<string, FooterSection> = {
  quickLinks: {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  resources: {
    title: "Featured Papers & Quizzes",
    links: [
      { label: "GK Quiz (English)", href: "/gk/english" },
      { label: "GK Quiz (हिन्दी)", href: "/gk/hindi" },
      { label: "Hindi Unseen Poems", href: "/poems/unseen-poems-hindi" },
      { label: "Polytechnic English", href: "/competitive-exams/polytechnic/english" },
      { label: "IIT Genius Exam Papers", href: "/competitive-exams/iit-genius" },
      { label: "Tripura University", href: "/university/tripura-university" },
      { label: "Thiruvalluvar University", href: "/university/thiruvalluvar-university" },
      { label: "LPU Question Papers", href: "/university/lpu" },
      { label: "AMU Question Papers", href: "/university/amu" },
      { label: "Class 8 Biology Paper", href: "/question-papers/class-8/biology" },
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

