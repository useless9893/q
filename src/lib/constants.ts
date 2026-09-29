import type { FooterSection, NavLink } from "@/types";

export const SITE_CONFIG = {
  name: "QuestionBodh",
  tagline: "Your Question Paper Hub",
  url: "https://www.questionbodh.com",
  description:
    "Find previous year question papers, model papers, syllabus, and solutions across school classes, state and central boards, university semesters, and competitive exams.",
  author: {
    name: "Mohd Aftab",
    title: "Founder & Lead Academic Curator",
    url: "https://www.questionbodh.com/about",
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

// Top-level navigation links with rich dropdown menus.
// Rule: Every single link MUST lead to a real, working page.
export const NAV_LINKS: NavLink[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Board Exams",
    items: [
      {
        label: "Bihar Board (BSEB)",
        href: "/board/bihar-board",
        description: "Matric & Inter objective questions with answer keys",
        badge: "1.02M Vol",
      },
      {
        label: "UP Board Class 10",
        href: "/board/up-board/class-10",
        description: "UPMSP High School previous years' question papers",
      },
      {
        label: "Madhyamik (WBBSE)",
        href: "/board/madhyamik",
        description: "West Bengal Class 10 Physical Science & Math papers",
      },
      {
        label: "HBSE Haryana 12th",
        href: "/board/hbse",
        description: "Board of School Education Haryana 12th papers",
      },
      {
        label: "HP Board Class 11",
        href: "/board/hp-board/class-11",
        description: "HPBOSE +1 Chemistry & Physics examination papers",
      },
      {
        label: "Odisha Board 10th",
        href: "/board/odisha-board/class-10",
        description: "BSE Odisha High School MIL Odia & exam sets",
      },
    ],
  },
  {
    label: "Competitive Exams",
    items: [
      {
        label: "UPSC Civil Services",
        href: "/competitive-exams/upsc",
        description: "IAS Prelims GS Paper 1 & CSAT past question papers",
        badge: "Popular",
      },
      {
        label: "CTET Paper 2",
        href: "/competitive-exams/ctet",
        description: "Central Teacher Eligibility Test solved questions",
      },
      {
        label: "KTET Category 3",
        href: "/competitive-exams/ktet",
        description: "Kerala High School Teacher Eligibility Test papers",
      },
      {
        label: "MPPSC State Service",
        href: "/competitive-exams/mppsc",
        description: "Madhya Pradesh PSC Prelims GS & CSAT exam papers",
      },
      {
        label: "Rajasthan BSTC",
        href: "/competitive-exams/bstc",
        description: "Pre D.El.Ed entrance papers with answer solutions",
      },
      {
        label: "WAEC / WASSCE English",
        href: "/competitive-exams/waec",
        description: "Senior School Certificate English & theory questions",
      },
      {
        label: "Polytechnic English",
        href: "/competitive-exams/polytechnic/english",
        description: "State Board 1st year diploma communication papers",
      },
      {
        label: "JNV Class 9 Entry",
        href: "/competitive-exams/jnv-class-9",
        description: "Navodaya Lateral Entry Selection Test papers",
      },
      {
        label: "Police Bharti",
        href: "/competitive-exams/police-bharti",
        description: "Mumbai & Pune Police Constable written test papers",
      },
      {
        label: "Hindustan Olympiad",
        href: "/competitive-exams/hindustan-olympiad",
        description: "Classes 6 & 9 talent search sample papers",
      },
      {
        label: "IIT Genius",
        href: "/competitive-exams/iit-genius",
        description: "National talent search & STEM foundation papers",
      },
      {
        label: "Dakshana Foundation",
        href: "/competitive-exams/dakshana",
        description: "JDST & NDST selection test question papers",
      },
    ],
  },
  {
    label: "Universities",
    items: [
      {
        label: "Aligarh Muslim University (AMU)",
        href: "/university/amu",
        description: "Class 11 Entrance & university semester papers",
        badge: "Central Univ",
      },
      {
        label: "Tripura University",
        href: "/university/tripura-university",
        description: "UG/PG semester exams for B.A, B.Sc, B.Com under CBCS",
      },
      {
        label: "Nagpur University (RTMNU)",
        href: "/university/nagpur-university",
        description: "Summer and winter B.Sc & B.Com semester question sets",
      },
      {
        label: "Thiruvalluvar University",
        href: "/university/thiruvalluvar-university",
        description: "Tamil literature foundation & degree exam papers",
      },
      {
        label: "Lovely Professional University (LPU)",
        href: "/university/lpu",
        description: "MTH 165, ECE 213, and B.Tech ETE exam papers",
      },
    ],
  },
  {
    label: "Chapter Q&A",
    items: [
      {
        label: "Suvira Story",
        href: "/chapter-questions/suvira-story",
        description: "Solved questions, character sketches & workbook answers",
      },
      {
        label: "Vibhu Kaka",
        href: "/chapter-questions/vibhu-kaka",
        description: "Hindi literature chapter Q&A and important extracts",
      },
      {
        label: "Vinay Ke Pad",
        href: "/chapter-questions/vinay-ke-pad",
        description: "Tulsidas pad vyakhya and exam questions with answers",
      },
      {
        label: "Binda Hindi Lesson",
        href: "/chapter-questions/binda-hindi",
        description: "Mahadevi Verma character analysis & textbook solutions",
      },
      {
        label: "Baat Athani Ki",
        href: "/chapter-questions/baat-athani-ki",
        description: "Sudarshan story questions, workbook answers & summary",
      },
      {
        label: "Springtime à la Carte",
        href: "/chapter-questions/springtime-a-la-carte",
        description: "O. Henry short story comprehension & analysis",
      },
      {
        label: "Hindi Unseen Poems",
        href: "/poems/unseen-poems-hindi",
        description: "Apathit Kavyansh with solved questions and answers",
        badge: "Special",
      },
    ],
  },
  {
    label: "GK Quiz",
    items: [
      {
        label: "GK Quiz (English)",
        href: "/gk/english",
        description: "Interactive general knowledge test across 4 categories",
        badge: "Live Quiz",
      },
      {
        label: "सामान्य ज्ञान क्विज (हिन्दी)",
        href: "/gk/hindi",
        description: "इतिहास, भूगोल और विज्ञान के 10-प्रश्न अभ्यास सेट",
      },
    ],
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
      { label: "Bihar Board Papers", href: "/board/bihar-board" },
      { label: "UP Board 10th Papers", href: "/board/up-board/class-10" },
      { label: "Madhyamik Papers", href: "/board/madhyamik" },
      { label: "Class 9 Bengali Paper", href: "/question-papers/class-9/bengali" },
      { label: "Class 8 Biology Paper", href: "/question-papers/class-8/biology" },
      { label: "HP Board Class 11", href: "/board/hp-board/class-11" },
      { label: "Odisha Board 10th", href: "/board/odisha-board/class-10" },
      { label: "UPSC Question Paper", href: "/competitive-exams/upsc" },
      { label: "KTET Category 3", href: "/competitive-exams/ktet" },
      { label: "Class 10 Hindi Paper (A & B)", href: "/question-papers/class-10/hindi" },
      { label: "Class 10 Sanskrit Model Paper", href: "/question-papers/class-10/sanskrit" },
      { label: "Class 10 Urdu Model Paper", href: "/question-papers/class-10/urdu" },
      { label: "AMU Question Papers", href: "/university/amu" },
      { label: "Polytechnic English", href: "/competitive-exams/polytechnic/english" },
      { label: "Tripura University", href: "/university/tripura-university" },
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

