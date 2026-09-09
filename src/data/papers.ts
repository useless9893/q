export interface Paper {
  id: string;
  slug: string[]; // ['class-8', 'biology'] or ['unseen-poems-hindi']
  fullPath?: string; // Canonical full route path
  title: string; // "8th Class Biology Question Paper"
  description: string; // SEO description
  class: string; // "8" or "Polytechnic" etc.
  subject: string; // "Biology"
  board: string; // "General" / "State Board" / "CBSE"
  years: string[]; // ["2017", "2018", "2019"]
  examTypes: string[]; // ["SA1", "SA2", "FA1", "FA3", "Annual"]
  language: string; // "English" / "Hindi" / "Both"
  primaryKeyword: string; // Main keyword for SEO
  secondaryKeywords: string[]; // All combined keywords
  keywords?: string[]; // Optional combined array for easy tag/meta use
  totalCombinedVolume: number; // Total search volume
  difficulty: number; // Average KD
  content: null; // No content yet
  relatedPaperIds: string[]; // IDs of related papers
}

export const PAPERS: Paper[] = [
  {
    id: "p1-unseen-poems-hindi",
    slug: ["unseen-poems-hindi"],
    fullPath: "/poems/unseen-poems-hindi",
    title: "Unseen Poem in Hindi with Questions and Answers",
    description:
      "Download and practice unseen poems in Hindi with questions and answers for school exams. Solved Hindi comprehension passages, practice exercises, and answer keys.",
    class: "All Classes",
    subject: "Hindi Poems",
    board: "CBSE / State Board",
    years: ["2023", "2024"],
    examTypes: ["Annual", "Unit Test"],
    language: "Hindi",
    primaryKeyword: "unseen poem in hindi with questions and answers",
    secondaryKeywords: [
      "unseen poems with questions and answers in hindi",
      "hindi poem with questions and answers",
    ],
    keywords: [
      "unseen poem in hindi with questions and answers",
      "unseen poems with questions and answers in hindi",
      "hindi poem with questions and answers",
    ],
    totalCombinedVolume: 958000,
    difficulty: 11,
    content: null,
    relatedPaperIds: ["p3-class-8-biology", "p4-class-8-maths", "p6-class-10-telugu"],
  },
  {
    id: "p2-class-9-bengali",
    slug: ["class-9", "bengali"],
    fullPath: "/question-papers/class-9/bengali",
    title: "Class 9 Bengali Question Paper 2019 & Madhyamik Model Papers",
    description:
      "Download West Bengal Class 9 Bengali question paper 2019 and previous year Madhyamik preparatory model papers with complete answer guidelines.",
    class: "9",
    subject: "Bengali",
    board: "State Board",
    years: ["2019", "2020"],
    examTypes: ["Summative", "Annual"],
    language: "Both",
    primaryKeyword: "class 9 bengali question 2019",
    secondaryKeywords: [
      "2019 bengali question paper",
      "bengali question of madhyamik 2019",
      "class eight bangla question",
    ],
    keywords: [
      "class 9 bengali question 2019",
      "2019 bengali question paper",
      "bengali question of madhyamik 2019",
      "class eight bangla question",
    ],
    totalCombinedVolume: 857000,
    difficulty: 11,
    content: null,
    relatedPaperIds: ["p3-class-8-biology", "p4-class-8-maths", "p10-class-8-social"],
  },
  {
    id: "p3-class-8-biology",
    slug: ["class-8", "biology"],
    fullPath: "/question-papers/class-8/biology",
    title: "8th Class Biology Question Paper (SA1, SA2 & FA3)",
    description:
      "Download 8th class biology question papers for 2017, 2018, and 2019 SA1, SA2, and FA3 examinations. Comprehensive previous years papers for 8th standard biology.",
    class: "8",
    subject: "Biology",
    board: "State Board",
    years: ["2017", "2018", "2019"],
    examTypes: ["SA1", "SA2", "FA1", "FA3", "Annual"],
    language: "English",
    primaryKeyword: "8th class biology question paper",
    secondaryKeywords: [
      "8th standard biology question paper",
      "8th std biology question paper",
      "8 class biology question paper 2017",
      "8th class biology question paper 2017",
      "8th class biology question paper 2018",
      "biology question paper 2019 class 8",
      "8th class biology question paper 2018 sa2",
      "8th class biology question paper 2019 sa2",
      "8th class sa2 biology question paper",
      "8th class fa3 biology question paper",
      "biology 8th class question paper",
    ],
    keywords: [
      "8th class biology question paper",
      "8th standard biology question paper",
      "8th std biology question paper",
      "8 class biology question paper 2017",
      "8th class biology question paper 2017",
      "8th class biology question paper 2018",
      "biology question paper 2019 class 8",
      "8th class biology question paper 2018 sa2",
      "8th class biology question paper 2019 sa2",
      "8th class sa2 biology question paper",
      "8th class fa3 biology question paper",
      "biology 8th class question paper",
    ],
    totalCombinedVolume: 2850000,
    difficulty: 20,
    content: null,
    relatedPaperIds: ["p4-class-8-maths", "p10-class-8-social", "p9-class-6-science"],
  },
  {
    id: "p4-class-8-maths",
    slug: ["class-8", "maths"],
    fullPath: "/question-papers/class-8/maths",
    title: "8th Class Maths Question Paper 2018 & SA1 Model Papers",
    description:
      "Get 8th class maths question paper 2018, SA1 mathematics question paper, and 8th standard maths sample model question papers with exam pattern details.",
    class: "8",
    subject: "Maths",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["SA1", "Annual"],
    language: "English",
    primaryKeyword: "8th class maths question paper 2018",
    secondaryKeywords: [
      "2018 8th class maths question paper",
      "8th standard maths question paper 2018",
      "2018 maths question paper 8th class",
      "maths sa 1 question paper",
      "sa1 maths question paper",
    ],
    keywords: [
      "8th class maths question paper 2018",
      "2018 8th class maths question paper",
      "8th standard maths question paper 2018",
      "2018 maths question paper 8th class",
      "maths sa 1 question paper",
      "sa1 maths question paper",
    ],
    totalCombinedVolume: 893000,
    difficulty: 24,
    content: null,
    relatedPaperIds: ["p3-class-8-biology", "p10-class-8-social", "p9-class-6-science"],
  },
  {
    id: "p5-polytechnic-english",
    slug: ["polytechnic", "english"],
    fullPath: "/competitive-exams/polytechnic/english",
    title: "Polytechnic English Question Paper 1st Year (Diploma)",
    description:
      "Download Polytechnic diploma 1st year English question papers. Practice previous semester questions, communication skills, and grammar model question papers.",
    class: "Polytechnic",
    subject: "English",
    board: "General",
    years: ["2021", "2022", "2023"],
    examTypes: ["Annual"],
    language: "English",
    primaryKeyword: "polytechnic english question paper 1st year",
    secondaryKeywords: [
      "polytechnic english question paper 1st year diploma",
      "diploma 1st year english paper",
    ],
    keywords: [
      "polytechnic english question paper 1st year",
      "polytechnic english question paper 1st year diploma",
      "diploma 1st year english paper",
    ],
    totalCombinedVolume: 201000,
    difficulty: 9,
    content: null,
    relatedPaperIds: ["p8-iit-genius", "p6-class-10-telugu"],
  },
  {
    id: "p6-class-10-telugu",
    slug: ["class-10", "telugu"],
    fullPath: "/question-papers/class-10/telugu",
    title: "10th Class Telugu SA1 & SA2 Question Paper",
    description:
      "Download 10th class Telugu SA1 and SA2 question papers for 2017 to 2019. Model papers with question pattern for AP and TS SSC board examinations.",
    class: "10",
    subject: "Telugu",
    board: "State Board",
    years: ["2017", "2018", "2019"],
    examTypes: ["SA1", "SA2"],
    language: "Both",
    primaryKeyword: "10th class telugu sa1 question paper",
    secondaryKeywords: [
      "sa2 telugu question paper 2018 2019",
      "10th class sa1 telugu question paper 2017 to 2018",
    ],
    keywords: [
      "10th class telugu sa1 question paper",
      "sa2 telugu question paper 2018 2019",
      "10th class sa1 telugu question paper 2017 to 2018",
    ],
    totalCombinedVolume: 390000,
    difficulty: 17,
    content: null,
    relatedPaperIds: ["p7-fa-question-papers", "p3-class-8-biology", "p4-class-8-maths"],
  },
  {
    id: "p7-fa-question-papers",
    slug: ["fa-question-papers"],
    fullPath: "/question-papers/fa-question-papers",
    title: "FA 1 Question Paper (Formative Assessment 1 Model Papers)",
    description:
      "Comprehensive FA 1 question paper collection for school exams. Access Formative Assessment 1 model question papers, unit tests, and revision papers.",
    class: "General",
    subject: "General",
    board: "State Board",
    years: ["2022", "2023", "2024"],
    examTypes: ["FA1"],
    language: "Both",
    primaryKeyword: "fa 1 question paper",
    secondaryKeywords: [
      "fa1 question paper",
      "fa 1 model question paper",
    ],
    keywords: [
      "fa 1 question paper",
      "fa1 question paper",
      "fa 1 model question paper",
    ],
    totalCombinedVolume: 492000,
    difficulty: 22,
    content: null,
    relatedPaperIds: ["p3-class-8-biology", "p4-class-8-maths", "p10-class-8-social"],
  },
  {
    id: "p8-iit-genius",
    slug: ["iit-genius"],
    fullPath: "/competitive-exams/iit-genius",
    title: "IIT Genius Question Paper & Previous Year Test Papers",
    description:
      "Practice IIT Genius question papers and previous year sample papers. Test your aptitude, science, and mathematics skills for talent search competitions.",
    class: "Competitive",
    subject: "Aptitude & Science",
    board: "General",
    years: ["2022", "2023"],
    examTypes: ["Annual"],
    language: "English",
    primaryKeyword: "iit genius question paper",
    secondaryKeywords: [
      "iit genius previous year question papers",
      "iit genius sample questions",
    ],
    keywords: [
      "iit genius question paper",
      "iit genius previous year question papers",
      "iit genius sample questions",
    ],
    totalCombinedVolume: 220000,
    difficulty: 16,
    content: null,
    relatedPaperIds: ["p4-class-8-maths", "p5-polytechnic-english"],
  },
  {
    id: "p9-class-6-science",
    slug: ["class-6", "science"],
    fullPath: "/question-papers/class-6/science",
    title: "6th Standard Science Question Paper 2018 (Government Model)",
    description:
      "Download 6th standard science question paper 2018 and government question papers. Complete 6th class science annual exam model questions with study tips.",
    class: "6",
    subject: "Science",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["Annual"],
    language: "English",
    primaryKeyword: "6th standard science question paper 2018",
    secondaryKeywords: [
      "6th class science government question papers",
      "6th class science government question papers 2018",
    ],
    keywords: [
      "6th standard science question paper 2018",
      "6th class science government question papers",
      "6th class science government question papers 2018",
    ],
    totalCombinedVolume: 893000,
    difficulty: 28,
    content: null,
    relatedPaperIds: ["p3-class-8-biology", "p4-class-8-maths", "p10-class-8-social"],
  },
  {
    id: "p10-class-8-social",
    slug: ["class-8", "social"],
    fullPath: "/question-papers/class-8/social",
    title: "8th Class Social Question Paper 2018 SA1 & SA2",
    description:
      "Download 8th class Social Studies question paper 2018 SA1 and government question papers for 8th class 2018 SA2. History, geography, and civics revision.",
    class: "8",
    subject: "Social",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["SA1", "SA2"],
    language: "English",
    primaryKeyword: "8th class social question paper 2018 sa1",
    secondaryKeywords: [
      "government question papers for 8th class 2018 sa2",
      "8th class social question paper 2018 sa1 government",
    ],
    keywords: [
      "8th class social question paper 2018 sa1",
      "government question papers for 8th class 2018 sa2",
      "8th class social question paper 2018 sa1 government",
    ],
    totalCombinedVolume: 2076000,
    difficulty: 23,
    content: null,
    relatedPaperIds: ["p3-class-8-biology", "p4-class-8-maths", "p9-class-6-science"],
  },
  {
    id: "p11-class-9-english",
    slug: ["class-9", "english"],
    fullPath: "/question-papers/class-9/english",
    title: "9th Class English Question Paper 2019 & Annual Model Papers",
    description:
      "Download 9th class 2019 English question paper, 9th annual model question paper, and Class 9 State Board exam papers with grammar exercises.",
    class: "9",
    subject: "English",
    board: "State Board",
    years: ["2019"],
    examTypes: ["Annual"],
    language: "English",
    primaryKeyword: "9th 2019 english question paper",
    secondaryKeywords: [
      "question paper 9th class 2019",
      "9th model question paper 2019 english",
      "9th class 2019 english question paper",
      "2019 9th question paper english",
      "9th english annual question paper 2019",
      "english question paper 2019 class 9 state board",
    ],
    keywords: [
      "9th 2019 english question paper",
      "question paper 9th class 2019",
      "9th model question paper 2019 english",
      "9th class 2019 english question paper",
      "2019 9th question paper english",
      "9th english annual question paper 2019",
      "english question paper 2019 class 9 state board",
    ],
    totalCombinedVolume: 3260000,
    difficulty: 23,
    content: null,
    relatedPaperIds: ["p2-class-9-bengali", "p4-class-8-maths"],
  },
  {
    id: "p23-class-8-physics",
    slug: ["class-8", "physics"],
    fullPath: "/question-papers/class-8/physics",
    title: "8th Class Physics Question Paper (Annual & Second Term)",
    description:
      "Download 8th class physics question paper and 8th standard second term exam model papers with key questions and solutions.",
    class: "8",
    subject: "Physics",
    board: "State Board",
    years: ["2018", "2019"],
    examTypes: ["Annual", "Term 2"],
    language: "English",
    primaryKeyword: "8th class physics question paper",
    secondaryKeywords: ["8th standard second term english question paper"],
    keywords: [
      "8th class physics question paper",
      "8th standard second term english question paper",
    ],
    totalCombinedVolume: 200000,
    difficulty: 22,
    content: null,
    relatedPaperIds: ["p3-class-8-biology", "p4-class-8-maths", "p10-class-8-social"],
  },
];

/**
 * Returns the canonical URL path for a paper.
 */
export function getPaperPath(paper: Paper): string {
  if (paper.fullPath) return paper.fullPath;
  return `/question-papers/${paper.slug.join("/")}`;
}

/**
 * Normalizes slug segments and finds a matching paper in the dataset.
 */
export function getPaperBySlug(slug: string[]): Paper | undefined {
  if (!slug || slug.length === 0) return undefined;
  const joinedSlug = slug.map((s) => s.toLowerCase().trim()).join("/");

  return PAPERS.find((p) => {
    const pSlug = p.slug.map((s) => s.toLowerCase().trim()).join("/");
    if (pSlug === joinedSlug) return true;
    const pathSlug = getPaperPath(p).replace(/^\/[^/]+\//, "");
    return pathSlug.toLowerCase() === joinedSlug;
  });
}

/**
 * Resolves a paper by its exact route path.
 */
export function getPaperByPath(path: string): Paper | undefined {
  const clean = path.replace(/\/+$/, "").toLowerCase();
  return PAPERS.find((p) => getPaperPath(p).toLowerCase() === clean);
}

/**
 * Returns all papers in a specific URL section (e.g. "question-papers", "poems", "competitive-exams").
 */
export function getPapersBySection(section: string): Paper[] {
  const prefix = `/${section.toLowerCase().trim()}/`;
  return PAPERS.filter((p) => getPaperPath(p).startsWith(prefix));
}

/**
 * Returns all available papers.
 */
export function getAllPapers(): Paper[] {
  return PAPERS;
}

/**
 * Returns only the papers that exist in our dataset referenced by relatedPaperIds.
 */
export function getRelatedPapers(paper: Paper): Paper[] {
  if (!paper.relatedPaperIds || paper.relatedPaperIds.length === 0) return [];

  return paper.relatedPaperIds
    .map((id) => PAPERS.find((p) => p.id === id))
    .filter((p): p is Paper => Boolean(p));
}
