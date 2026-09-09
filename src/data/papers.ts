export interface Paper {
  id: string;
  slug: string[]; // e.g. ['class-8', 'biology'] for /question-papers/class-8/biology
  title: string; // e.g. "8th Class Biology Question Paper (SA1, SA2 & Annual)"
  description: string; // SEO meta description
  class: string; // e.g. "Class 8"
  subject: string; // e.g. "Biology"
  board: string; // e.g. "State Board / CBSE"
  years: string[]; // e.g. ["2017", "2018", "2019"]
  examTypes: string[]; // e.g. ["SA1", "SA2", "FA1", "Annual"]
  language: string; // e.g. "English"
  primaryKeyword: string; // Main target keyword
  secondaryKeywords: string[]; // Combined synonyms / variations
  keywords: string[]; // Array of all keywords this page targets
  totalCombinedVolume: number; // Aggregate search volume
  difficulty: number; // Average keyword difficulty KD
  content: null; // Placeholder for Phase 5 content
  relatedPaperIds: string[]; // IDs of related papers in this dataset
}

export const PAPERS: Paper[] = [
  {
    id: "p1-unseen-poems-hindi",
    slug: ["poems", "unseen-poems-hindi"],
    title: "Unseen Poem in Hindi with Questions and Answers",
    description:
      "Practice unseen poems in Hindi with questions and answers for school exams. Includes Hindi comprehension passages, solved practice questions, and marking scheme.",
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
    title: "Class 9 Bengali Question Paper 2019 & Model Papers",
    description:
      "Download Class 9 Bengali question papers from 2019, Madhyamik preparatory questions, and class 8 to 9 Bengali sample model papers with guidance.",
    class: "Class 9",
    subject: "Bengali",
    board: "WBBSE / State Board",
    years: ["2019", "2020"],
    examTypes: ["Summative", "Annual"],
    language: "Bengali",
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
    title: "8th Class Biology Question Paper (SA1, SA2 & Annual)",
    description:
      "Download 8th class biology question papers for 2017, 2018, and 2019 SA2 & FA3 exams. Free question papers for 8th standard biology with preparation tips.",
    class: "Class 8",
    subject: "Biology",
    board: "State Board / CBSE",
    years: ["2017", "2018", "2019"],
    examTypes: ["SA1", "SA2", "FA3", "Annual"],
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
    title: "8th Class Maths Question Paper (SA1 & Annual 2018)",
    description:
      "Get 8th class maths question paper 2018, SA1 maths question paper, and 8th standard mathematics previous year model papers with pattern overview.",
    class: "Class 8",
    subject: "Mathematics",
    board: "State Board / CBSE",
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
    title: "Polytechnic English Question Paper 1st Year (Diploma)",
    description:
      "Download Polytechnic diploma 1st year English question papers. Essential model papers, grammar practice questions, and previous year semester exam papers.",
    class: "Diploma / Polytechnic",
    subject: "English",
    board: "BTE / State Technical Board",
    years: ["2021", "2022", "2023"],
    examTypes: ["Semester 1", "Annual"],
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
    title: "10th Class Telugu SA1 & SA2 Question Paper",
    description:
      "Download 10th class Telugu SA1 and SA2 question papers from 2017 to 2019. Model papers with blue print for AP and TS SSC board examinations.",
    class: "Class 10",
    subject: "Telugu",
    board: "BSEAP / BSE Telangana",
    years: ["2017", "2018", "2019"],
    examTypes: ["SA1", "SA2"],
    language: "Telugu",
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
    title: "FA 1 Question Paper (Formative Assessment 1 Model Papers)",
    description:
      "Comprehensive FA 1 question papers collection for school students. Access Formative Assessment 1 model question papers, sample tests, and question banks.",
    class: "Classes 6-10",
    subject: "All Subjects",
    board: "State Board / SCERT",
    years: ["2022", "2023", "2024"],
    examTypes: ["FA1"],
    language: "English / Regional",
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
    slug: ["competitive-exams", "iit-genius"],
    title: "IIT Genius Question Paper & Previous Year Test Papers",
    description:
      "Practice IIT Genius question papers and previous year sample papers. Test your aptitude, science, and mathematics concepts for talent search competitions.",
    class: "Competitive / Talent Exam",
    subject: "Aptitude & Science",
    board: "National Talent Foundation",
    years: ["2022", "2023"],
    examTypes: ["Talent Search", "Scholarship"],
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
    title: "6th Standard Science Question Paper (Government & Model Papers)",
    description:
      "Download 6th standard science question papers (2018 & government question papers). Class 6 science model papers, annual exam tests, and syllabus questions.",
    class: "Class 6",
    subject: "Science",
    board: "State Board / Government",
    years: ["2018", "2019"],
    examTypes: ["Annual", "Government Model"],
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
    title: "8th Class Social Question Paper (SA1, SA2 2018)",
    description:
      "Download 8th class Social Studies question paper 2018 SA1 & SA2 government question papers. Comprehensive revision for history, geography, and civics.",
    class: "Class 8",
    subject: "Social Studies",
    board: "State Board / Government",
    years: ["2018", "2019"],
    examTypes: ["SA1", "SA2"],
    language: "English",
    primaryKeyword: "8th class social question paper 2018 sa1",
    secondaryKeywords: [
      "government question papers for 8th class 2018 sa2",
      "8th social sa1 paper",
    ],
    keywords: [
      "8th class social question paper 2018 sa1",
      "government question papers for 8th class 2018 sa2",
      "8th social sa1 paper",
    ],
    totalCombinedVolume: 2070000,
    difficulty: 22,
    content: null,
    relatedPaperIds: ["p3-class-8-biology", "p4-class-8-maths", "p9-class-6-science"],
  },
];

/**
 * Normalizes slug segments and finds a matching paper in the dataset.
 */
export function getPaperBySlug(slug: string[]): Paper | undefined {
  if (!slug || slug.length === 0) return undefined;
  const joinedSlug = slug.map((s) => s.toLowerCase().trim()).join("/");

  return PAPERS.find((p) => p.slug.map((s) => s.toLowerCase().trim()).join("/") === joinedSlug);
}

/**
 * Returns all available Tier 1 papers.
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
